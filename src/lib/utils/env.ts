import { envsafe, str } from "envsafe";

export const env = envsafe({
  NEXT_PUBLIC_APP_NAME: str({
    default: "Enterprise Application",
    desc: "Name of the application displayed in UI",
  }),

  NEXTAUTH_SECRET: str({
    desc: "Secret key for session encryption",
    allowEmpty: true, // we'll generate later when we add Auth
  }),
});
