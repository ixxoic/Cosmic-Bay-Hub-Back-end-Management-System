//回复内容
export type ReplyData = {
  id: number;
  article?: {
    id: number;
    title: string;
  };
  user_id: string | number; //有游客和登录用户
  user_name: string;
  imgUrl: string;
  content: string;
  moment: string;
  complaint?: number;
  isread: number;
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
  file_name: string;  //文件名
  format: string;  //格式
  subset_id?: number;  //所属类型
  selected?: boolean;  //是否选择
  isLike?: boolean;  //是否收藏
  moment: Date
}

//标签
export interface LabelData {
  id: number | string;
  label_name: number | string;
  moment?: Date;
}

//文章
export interface ArticleData {
  id: number;
  title: string;
  subset_id?: number;
  moment: Date;
  label?: string[];  //标签可以有多个
  introduce?: string; //简介
  cover?: string; //封面地址
  views: number; //查看次数
  state: number; //状态 0未发布 1已发布
  comment: number;
  praise: number; //点赞次数
  content?: string;
}

//日记
export interface DiaryData {
  id?: number;
  title?: string;
  moment?: Date;
  weather_id: number;
  mood: number;
  content?: string;
  picture?: string;
}

//表单数据
export interface FormData {
  title?: string,
  subset_id?: number,
  label: string[],
  introduce?: string,
  cover?: string,
  classify?: number,
}