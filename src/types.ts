export interface Memory {
  id: number;
  image: string;
  title: string;
  date: string;
  animation: any;
}

export type Screen = 'intro' | 'surprise' | 'memories' | 'letter';
