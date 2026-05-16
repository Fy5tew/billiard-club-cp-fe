import type {
  TournamentBracketDto,
  TournamentParticipantDto,
  UpdateTournamentBracketSeedingRequestBody,
} from '@/api/types/tournaments.types';

export type TournamentBracketSeedingEditorProps = {
  bracket: TournamentBracketDto;
  participants: TournamentParticipantDto[];
  canEdit?: boolean;
  canConfirm?: boolean;
  isActionLoading?: boolean;
  onSave: (data: UpdateTournamentBracketSeedingRequestBody) => void;
  onRandomize: () => void;
  onConfirm: () => void;
};
