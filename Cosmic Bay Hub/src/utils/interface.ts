//回复内容
export type ReplyData = {
  id: number;
  article?: {
    id: number;
    title: string;
  };
  user: {
    id: string | number; //有游客和登录用户
    name: string;
    imgurl: string;
  };
  comment: string;
  moment: string;
  complaint?: number;
};

//文章分组
export type SubsetData = {
  id: number | string;
  name: string | number;
  value: number;
  moment?: string;
}