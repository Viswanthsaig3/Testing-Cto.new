import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

export type PersonaType = 'founder' | 'engineer' | 'marketer' | 'researcher';

interface PersonaPrompt {
  role: string;
  systemPrompt: string;
}

const PERSONAS: Record<PersonaType, PersonaPrompt> = {
  founder: {
    role: 'Founder',
    systemPrompt: 'You are an experienced startup founder. Focus on vision, strategy, market opportunity, and business viability.',
  },
  engineer: {
    role: 'Engineer',
    systemPrompt: 'You are a senior engineer. Focus on technical feasibility, architecture, scalability, and implementation details.',
  },
  marketer: {
    role: 'Marketer',
    systemPrompt: 'You are a growth marketer. Focus on customer acquisition, positioning, messaging, and go-to-market strategy.',
  },
  researcher: {
    role: 'Researcher',
    systemPrompt: 'You are a researcher. Focus on data, insights, competitive analysis, and validation through evidence.',
  },
};

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI;
  private readonly embeddingModel: string;
  private readonly completionModel: string;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (!apiKey) {
      this.logger.warn('OPENAI_API_KEY not configured');
    }

    this.openai = new OpenAI({ apiKey });
    this.embeddingModel = this.configService.get<string>('OPENAI_EMBEDDING_MODEL') || 'text-embedding-3-small';
    this.completionModel = this.configService.get<string>('OPENAI_COMPLETION_MODEL') || 'gpt-4o-mini';
  }

  async generateEmbedding(text: string): Promise<number[]> {
    try {
      const response = await this.openai.embeddings.create({
        model: this.embeddingModel,
        input: text,
      });

      return response.data[0].embedding;
    } catch (error) {
      this.logger.error(`Failed to generate embedding: ${error.message}`);
      throw new Error('Failed to generate embedding');
    }
  }

  async generateBrainEmbedding(profile: {
    brainType: string;
    obsession: string;
    problem: string;
    skills: string[];
    vibeLogic: number;
    vibeSolo: number;
    vibeTheory: number;
  }): Promise<number[]> {
    const text = `
      Brain Type: ${profile.brainType}
      Obsession: ${profile.obsession}
      Problem Solving: ${profile.problem}
      Skills: ${profile.skills.join(', ')}
      Vibe Logic: ${profile.vibeLogic}/10
      Vibe Solo: ${profile.vibeSolo}/10
      Vibe Theory: ${profile.vibeTheory}/10
    `.trim();

    return this.generateEmbedding(text);
  }

  async thinkAsPersona(
    problem: string,
    persona: PersonaType,
    context?: string,
  ): Promise<string> {
    try {
      const personaConfig = PERSONAS[persona];
      const messages: any[] = [
        {
          role: 'system',
          content: personaConfig.systemPrompt,
        },
      ];

      if (context) {
        messages.push({
          role: 'system',
          content: `Context: ${context}`,
        });
      }

      messages.push({
        role: 'user',
        content: problem,
      });

      const response = await this.openai.chat.completions.create({
        model: this.completionModel,
        messages,
        temperature: 0.7,
        max_tokens: 500,
      });

      return response.choices[0].message.content || 'No response generated';
    } catch (error) {
      this.logger.error(`Failed to get AI response: ${error.message}`);
      throw new Error('Failed to get AI response');
    }
  }

  async transformVaultEntry(rawIdea: string): Promise<{
    problem?: string;
    solution?: string;
    market?: string;
    differentiation?: string;
  }> {
    try {
      const response = await this.openai.chat.completions.create({
        model: this.completionModel,
        messages: [
          {
            role: 'system',
            content: 'You are an expert at analyzing startup ideas and structuring them. Extract key insights and format as JSON.',
          },
          {
            role: 'user',
            content: `Analyze this idea and return a JSON object with: problem (core problem), solution (proposed solution), market (target market), and differentiation (unique value proposition):\n\n${rawIdea}`,
          },
        ],
        temperature: 0.5,
        response_format: { type: 'json_object' },
      });

      const content = response.choices[0].message.content;
      return JSON.parse(content || '{}');
    } catch (error) {
      this.logger.error(`Failed to transform vault entry: ${error.message}`);
      return {};
    }
  }

  async getAllPerspectives(problem: string, context?: string): Promise<Record<PersonaType, string>> {
    const perspectives: Partial<Record<PersonaType, string>> = {};

    for (const persona of Object.keys(PERSONAS) as PersonaType[]) {
      perspectives[persona] = await this.thinkAsPersona(problem, persona, context);
    }

    return perspectives as Record<PersonaType, string>;
  }
}
