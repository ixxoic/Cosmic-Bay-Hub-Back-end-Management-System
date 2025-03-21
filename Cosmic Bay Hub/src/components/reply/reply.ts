import type { ReplyData } from "../../utils/interface";

export type CommentProps = {
  pageSize: number;
  height: string,
}

//私信和评论共用
export type ReplyProps = {
  content?: ReplyData;
  isComment: boolean;
}

export type messageProps = {
  active: boolean;
  pageSize: number;
}