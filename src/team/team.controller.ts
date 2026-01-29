import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { TeamService } from './team.service';
import { CreateTeamDto, UpdateTeamDto, AddMemberDto, UpdateMemberRoleDto } from './dto/team.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiTags('team')
@Controller('team')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new team' })
  @ApiResponse({ status: 201, description: 'Team created' })
  async createTeam(@CurrentUser('id') userId: string, @Body() dto: CreateTeamDto) {
    return this.teamService.createTeam(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all teams for current user' })
  @ApiResponse({ status: 200, description: 'Teams retrieved' })
  async getMyTeams(@CurrentUser('id') userId: string) {
    return this.teamService.getMyTeams(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get team by ID' })
  @ApiResponse({ status: 200, description: 'Team retrieved' })
  @ApiResponse({ status: 404, description: 'Team not found' })
  @ApiParam({ name: 'id', description: 'Team ID' })
  async getTeam(@Param('id') teamId: string) {
    return this.teamService.getTeamById(teamId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update team information' })
  @ApiResponse({ status: 200, description: 'Team updated' })
  @ApiResponse({ status: 404, description: 'Team not found' })
  @ApiParam({ name: 'id', description: 'Team ID' })
  async updateTeam(
    @CurrentUser('id') userId: string,
    @Param('id') teamId: string,
    @Body() dto: UpdateTeamDto,
  ) {
    return this.teamService.updateTeam(teamId, userId, dto);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Add a member to the team' })
  @ApiResponse({ status: 200, description: 'Member added' })
  @ApiResponse({ status: 404, description: 'Team not found' })
  @ApiParam({ name: 'id', description: 'Team ID' })
  async addMember(
    @CurrentUser('id') userId: string,
    @Param('id') teamId: string,
    @Body() dto: AddMemberDto,
  ) {
    return this.teamService.addMember(teamId, userId, dto);
  }

  @Delete(':id/members/:memberId')
  @ApiOperation({ summary: 'Remove a member from the team' })
  @ApiResponse({ status: 200, description: 'Member removed' })
  @ApiResponse({ status: 404, description: 'Team not found' })
  @ApiParam({ name: 'id', description: 'Team ID' })
  @ApiParam({ name: 'memberId', description: 'Member user ID' })
  async removeMember(
    @CurrentUser('id') userId: string,
    @Param('id') teamId: string,
    @Param('memberId') memberId: string,
  ) {
    return this.teamService.removeMember(teamId, userId, memberId);
  }

  @Put(':id/members/:memberId/role')
  @ApiOperation({ summary: 'Update member role' })
  @ApiResponse({ status: 200, description: 'Member role updated' })
  @ApiResponse({ status: 404, description: 'Team not found' })
  @ApiParam({ name: 'id', description: 'Team ID' })
  @ApiParam({ name: 'memberId', description: 'Member user ID' })
  async updateMemberRole(
    @CurrentUser('id') userId: string,
    @Param('id') teamId: string,
    @Param('memberId') memberId: string,
    @Body() dto: UpdateMemberRoleDto,
  ) {
    return this.teamService.updateMemberRole(teamId, userId, memberId, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a team' })
  @ApiResponse({ status: 200, description: 'Team deleted' })
  @ApiResponse({ status: 404, description: 'Team not found' })
  @ApiParam({ name: 'id', description: 'Team ID' })
  async deleteTeam(@CurrentUser('id') userId: string, @Param('id') teamId: string) {
    return this.teamService.deleteTeam(teamId, userId);
  }
}
