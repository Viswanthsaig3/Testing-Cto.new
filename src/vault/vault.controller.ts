import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { VaultService } from './vault.service';
import { CreateVaultEntryDto, UpdateVaultEntryDto, BroadcastVaultDto } from './dto/vault.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/user.decorator';

@ApiTags('vault')
@Controller('brain-vault')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class VaultController {
  constructor(private readonly vaultService: VaultService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new vault entry' })
  @ApiResponse({ status: 201, description: 'Vault entry created' })
  async createEntry(@CurrentUser('id') userId: string, @Body() dto: CreateVaultEntryDto) {
    return this.vaultService.createEntry(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get user vault entries' })
  @ApiResponse({ status: 200, description: 'Vault entries retrieved' })
  @ApiQuery({ name: 'includePublic', required: false, type: Boolean })
  async getEntries(
    @CurrentUser('id') userId: string,
    @Query('includePublic') includePublic?: string,
  ) {
    return this.vaultService.getUserEntries(userId, includePublic === 'true');
  }

  @Get('broadcasted')
  @ApiOperation({ summary: 'Get broadcasted vault entries from other users' })
  @ApiResponse({ status: 200, description: 'Broadcasted entries retrieved' })
  async getBroadcastedEntries(@CurrentUser('id') userId: string) {
    return this.vaultService.getBroadcastedEntries(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get vault entry by ID' })
  @ApiResponse({ status: 200, description: 'Vault entry retrieved' })
  @ApiResponse({ status: 404, description: 'Entry not found' })
  @ApiParam({ name: 'id', description: 'Vault entry ID' })
  async getEntry(@CurrentUser('id') userId: string, @Param('id') entryId: string) {
    return this.vaultService.getEntryById(entryId, userId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update vault entry' })
  @ApiResponse({ status: 200, description: 'Vault entry updated' })
  @ApiResponse({ status: 404, description: 'Entry not found' })
  @ApiParam({ name: 'id', description: 'Vault entry ID' })
  async updateEntry(
    @CurrentUser('id') userId: string,
    @Param('id') entryId: string,
    @Body() dto: UpdateVaultEntryDto,
  ) {
    return this.vaultService.updateEntry(entryId, userId, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete vault entry' })
  @ApiResponse({ status: 200, description: 'Vault entry deleted' })
  @ApiResponse({ status: 404, description: 'Entry not found' })
  @ApiParam({ name: 'id', description: 'Vault entry ID' })
  async deleteEntry(@CurrentUser('id') userId: string, @Param('id') entryId: string) {
    return this.vaultService.deleteEntry(entryId, userId);
  }

  @Post(':id/broadcast')
  @ApiOperation({ summary: 'Toggle broadcast status of vault entry' })
  @ApiResponse({ status: 200, description: 'Broadcast status updated' })
  @ApiResponse({ status: 404, description: 'Entry not found' })
  @ApiParam({ name: 'id', description: 'Vault entry ID' })
  async toggleBroadcast(
    @CurrentUser('id') userId: string,
    @Param('id') entryId: string,
    @Body() dto: BroadcastVaultDto,
  ) {
    return this.vaultService.toggleBroadcast(entryId, userId, dto.broadcast);
  }
}
