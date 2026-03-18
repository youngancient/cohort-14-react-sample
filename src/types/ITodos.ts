export interface ITodo {
  title: string;
  id: string;
  desc: string;
  isCompleted: boolean;
  isUpdated: boolean;
  completedAt: string | null;
}

export interface IUpdating {
    status:boolean;
    id:string;
}
export interface IForms {
    title:string;
    desc:string;
}