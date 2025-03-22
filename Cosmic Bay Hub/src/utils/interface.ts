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

//文件
export interface FileData {
  id: number;
  url: string;  //地址路径
  fileName: string;  //文件名
  format: string;  //格式
  subsetId: number;  //所属类型
  selected?: boolean;  //是否选择
  isLike: boolean;  //是否收藏
}