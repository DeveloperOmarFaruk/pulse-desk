export type Msg = {
  from: "me" | "them";
  text: string;
  time: string;
  status?: string;
};
