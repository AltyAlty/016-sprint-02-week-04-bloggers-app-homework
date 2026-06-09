import jwt, { SignOptions } from 'jsonwebtoken';

/*Адаптер "jwtAdapter" для работы с библиотекой jsonwebtoken.*/
export const jwtAdapter = {
  /*Метод "createToken()" для создания JWT.*/
  async createToken(userId: string, secret: string, time: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const onSignComplete = (error: Error | null, token: string | undefined): void => {
        if (error) reject(error);
        else resolve(token as string);
      };

      jwt.sign({ userId }, secret, { expiresIn: time as SignOptions['expiresIn'] }, onSignComplete);
    });

    /*Синхронная версия.*/
    // return jwt.sign({ userId }, secret, { expiresIn: time as SignOptions['expiresIn'] });
  },

  /*Метод "verifyToken()" для верификации JWT.*/
  async verifyToken(token: string, secret: string): Promise<{ userId: string } | null> {
    return new Promise(resolve => {
      const onVerifyComplete = (error: Error | null, decoded: unknown): void => {
        if (error) {
          console.log('Token verification error');
          console.log(error);
          resolve(null);
        } else resolve(decoded as { userId: string });
      };

      jwt.verify(token, secret, onVerifyComplete);
    });

    /*Синхронная версия.*/
    // try {
    //   return jwt.verify(token, secret) as { userId: string };
    // } catch (error) {
    //   console.error('Token verification error');
    //   console.log(error);
    //   return null;
    // }
  },
};
