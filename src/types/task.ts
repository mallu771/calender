export type Category = "To Do" | "In Progress" | "Review" | "Completed";

export type Task = {
  id: string;
  title: string;
  start: string; 
  end: string;  
  category: Category;
};
