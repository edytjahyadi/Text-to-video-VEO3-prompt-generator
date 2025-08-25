
export interface Character {
  id: string;
  race: string;
  gender: string;
  age: string;
  outfit: string;
  hairstyle: string;
  voice: string;
  description: string;
}

export interface Dialogue {
  id: string;
  characterId: string;
  line: string;
}

export interface EnvironmentSettings {
  setting: string;
  lighting: string;
  cameraAngle: string;
  shotType: string;
  style: string;
}

export interface GeneratedPrompts {
  indonesian: string;
  json: string;
}
