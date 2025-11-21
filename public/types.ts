
export type TaskType = {
  id?: number;
  title: string;
  description?: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
};


export const STATUS = ["Todo", "InProgress", "Testing", "Done"];