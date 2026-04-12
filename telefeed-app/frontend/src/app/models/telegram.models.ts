export interface TelegramMessage {
  id: number;
  channelId: number;
  channelName: string;
  text: string;
  date: number;
  views?: number;
  forwards?: number;
}

export interface TelegramChannel {
  id: number;
  title: string;
  username: string;
  participantsCount?: number;
  isMegagroup?: boolean;
}
