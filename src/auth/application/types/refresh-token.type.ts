/*Тип для RT.*/
export type RefreshTokenType = {
  token: string;
  expirationDate: Date;
  blacklisted: boolean;
};
