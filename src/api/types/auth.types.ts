export type RegisterRequestBody = {
  email: string;
  name: string;
  surname: string;
  password: string;
};

export type LoginRequestBody = {
  email: string;
  password: string;
};

export type TokensResponseBody = {
  accessToken: string;
};

export type ActivateRequestBody = {
  activationToken: string;
};
