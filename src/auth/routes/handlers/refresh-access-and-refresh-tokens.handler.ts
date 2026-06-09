import { Request, Response } from 'express';
import { IdType } from '../../../core/types/id.type';
import { RefreshAccessAndRefreshTokensOutputDTO } from '../output-dto/refresh-token.output-dto';
import { Result } from '../../../core/types/result/result.type';
import { errorsHandler } from '../../../core/errors/errors.handler';
import { HttpStatuses } from '../../../core/types/http-statuses';
import { authService } from '../../application/auth.service';
import { mapResultCodeToHttpStatus } from '../../../core/utils/result/map-result-code-to-http-status';

/*Функция-обработчик "refreshAccessAndRefreshTokensHandler()" для POST-запросов по получению новой пары AT/RT.*/
export const refreshAccessAndRefreshTokensHandler = async (
  req: Request<{}, {}, {}, {}, IdType>,
  res: Response<RefreshAccessAndRefreshTokensOutputDTO>
) => {
  try {
    /*Получаем ID пользователя.*/
    const userId: string = req.userId?.id as string;
    /*Если ID пользователя получить не удалось, то сообщаем клиенту об отказе в аутентификации.*/
    if (!userId) return res.sendStatus(HttpStatuses.Unauthorized_401);
    /*Получаем текущий RT.*/
    const currentRefreshToken: string = req.cookies.refreshToken;

    /*Просим сервис "authService" перевыпустить пару AT/RT.*/
    const createAccessAndRefreshTokensResult: Result<{ accessToken: string; refreshToken: string }> =
      await authService.createAccessAndRefreshTokens(currentRefreshToken, userId);

    /*Получаем HTTP-статус операции по перевыпуску пары AT/RT.*/
    const createAccessAndRefreshTokensResultHttpStatus: HttpStatuses = mapResultCodeToHttpStatus(
      createAccessAndRefreshTokensResult.status
    );

    /*Отправляем AT (в теле ответа) и RT (в cookies) клиенту.*/
    return res
      .cookie('refreshToken', createAccessAndRefreshTokensResult.data.refreshToken, { httpOnly: true, secure: true })
      .status(createAccessAndRefreshTokensResultHttpStatus)
      .send({ accessToken: createAccessAndRefreshTokensResult.data.accessToken });
  } catch (error: unknown) {
    /*Если была перехвачена ошибка, то обрабатываем ее.*/
    errorsHandler(error, res);
  }
};
