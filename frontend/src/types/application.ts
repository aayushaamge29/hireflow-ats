export type Application = {
  _id: string;

  status:
    | "applied"
    | "reviewing"
    | "shortlisted"
    | "rejected"
    | "hired";

  createdAt: string;

  candidate: {
    _id: string;
    name: string;
    email: string;
  };

  job: {
    _id: string;
    title: string;
    company: string;
  };
};