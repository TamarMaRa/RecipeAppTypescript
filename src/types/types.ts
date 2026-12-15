export type Recipe = {
  id: string;
  title: string;
  ingredients: string[];
  instructions: string[];
  src?: string | null;
};

export type Error = {
  title: string;
  message: string;
};
