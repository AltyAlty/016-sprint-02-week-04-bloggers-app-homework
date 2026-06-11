import 'dotenv/config';
import { createUser } from '../../utils/users/create-user';
import { jwtAdapter } from '../../../src/auth/adapters/jwt.adapter';
import { getCreateUserInputDTO } from '../../utils/users/get-create-user-input-dto';
import { loginUserReturnAccessToken } from '../../utils/auth/login-user-return-access-token';
import { doBeforeTests, doBeforeTestsWithMongoMemoryServer } from '../../utils/common/do-before-tests';
import { CreateUserInputDTO } from '../../../src/users/routes/input-dto/create-user.input-dto';
import { LoginDataInputDTO } from '../../../src/auth/routes/input-dto/login-data.input-dto';
import { UserOutputDTO } from '../../../src/users/routes/output-dto/user.output-dto';
import { getAuthDataByAccessToken } from '../../utils/auth/get-auth-data-by-access-token';
import { MeOutputDTO } from '../../../src/auth/routes/output-dto/me.output-dto';
import { SETTINGS } from '../../../src/core/settings/settings';
import { loginUserReturnAccessAndRefreshTokens } from '../../utils/auth/login-user-return-access-and-refresh-tokens';
import { refreshAccessAndRefreshTokens } from '../../utils/auth/refresh-access-and-refresh-tokens';
import { authRepository } from '../../../src/auth/repositories/auth.repository';
import { RefreshTokenDBType } from '../../../src/auth/repositories/types/refresh-token-db.type';
import { revokeRefreshToken } from '../../utils/auth/revoke-refresh-token';

describe('Auth API', () => {
  // const app = doBeforeTests();
  const app = doBeforeTestsWithMongoMemoryServer();

  it('✅ 001 should authenticate a user when a valid body passed; POST /api/auth/login', async () => {
    const createUserData: CreateUserInputDTO = getCreateUserInputDTO();
    const createUserLogin: string = createUserData.login;
    const createUserEmail: string = createUserData.email;
    const createUserPassword: string = createUserData.password;
    const createdUser: UserOutputDTO = await createUser(app, createUserData);
    const createdUserId: string = createdUser.id;
    const loginUserData_01: LoginDataInputDTO = { loginOrEmail: createUserLogin, password: createUserPassword };
    const loginUserData_02: LoginDataInputDTO = { loginOrEmail: createUserEmail, password: createUserPassword };

    const {
      accessToken: accessToken_01,
      refreshToken: refreshToken_01,
      hasHttpOnly: hasHttpOnly_01,
      hasSecure: hasSecure_01,
      hasPath: hasPath_01,
    }: {
      accessToken: string;
      refreshToken: string;
      hasHttpOnly: boolean;
      hasSecure: boolean;
      hasPath: boolean;
    } = await loginUserReturnAccessAndRefreshTokens(app, loginUserData_01);

    const {
      accessToken: accessToken_02,
      refreshToken: refreshToken_02,
      hasHttpOnly: hasHttpOnly_02,
      hasSecure: hasSecure_02,
      hasPath: hasPath_02,
    }: {
      accessToken: string;
      refreshToken: string;
      hasHttpOnly: boolean;
      hasSecure: boolean;
      hasPath: boolean;
    } = await loginUserReturnAccessAndRefreshTokens(app, loginUserData_02);

    const decodedAccessToken_01: { userId: string } | null = await jwtAdapter.verifyToken(
      accessToken_01,
      SETTINGS.AT_SECRET!
    );

    const decodedAccessToken_02: { userId: string } | null = await jwtAdapter.verifyToken(
      accessToken_02,
      SETTINGS.AT_SECRET!
    );

    const decodedRefreshToken_01: { userId: string } | null = await jwtAdapter.verifyToken(
      refreshToken_01,
      SETTINGS.RT_SECRET!
    );

    const decodedRefreshToken_02: { userId: string } | null = await jwtAdapter.verifyToken(
      refreshToken_02,
      SETTINGS.RT_SECRET!
    );

    expect(typeof accessToken_01).toBe('string');
    expect(typeof accessToken_02).toBe('string');
    expect(typeof refreshToken_01).toBe('string');
    expect(typeof refreshToken_02).toBe('string');
    expect(accessToken_01.length).toBeGreaterThan(3);
    expect(accessToken_02.length).toBeGreaterThan(3);
    expect(refreshToken_01.length).toBeGreaterThan(3);
    expect(refreshToken_02.length).toBeGreaterThan(3);
    expect(hasHttpOnly_01).toBeTruthy();
    expect(hasSecure_01).toBeTruthy();
    expect(hasPath_01).toBeTruthy();
    expect(hasHttpOnly_02).toBeTruthy();
    expect(hasSecure_02).toBeTruthy();
    expect(hasPath_02).toBeTruthy();
    expect(decodedAccessToken_01).not.toBeNull();
    expect(decodedAccessToken_02).not.toBeNull();
    expect(decodedRefreshToken_01).not.toBeNull();
    expect(decodedRefreshToken_02).not.toBeNull();
    expect(decodedAccessToken_01!.userId).toBe(createdUserId);
    expect(decodedAccessToken_02!.userId).toBe(createdUserId);
    expect(decodedRefreshToken_01!.userId).toBe(createdUserId);
    expect(decodedRefreshToken_02!.userId).toBe(createdUserId);
  });

  it('✅ 002 should return user data when a valid access token passed; GET /api/auth/me', async () => {
    const createUserData: CreateUserInputDTO = getCreateUserInputDTO();
    const createUserLogin: string = createUserData.login;
    const createUserEmail: string = createUserData.email;
    const createUserPassword: string = createUserData.password;
    const createdUser: UserOutputDTO = await createUser(app, createUserData);
    const loginUserData: LoginDataInputDTO = { loginOrEmail: createUserLogin, password: createUserPassword };
    const accessToken: string = await loginUserReturnAccessToken(app, loginUserData);

    const authCreatedUserData: MeOutputDTO = await getAuthDataByAccessToken(app, accessToken);

    expect(authCreatedUserData).toEqual({
      login: createUserLogin,
      email: createUserEmail,
      userId: createdUser.id,
    });
  });

  it('✅ 003 should create new AT/RT when a valid refresh token passed; POST /api/auth/refresh-token', async () => {
    const createUserData: CreateUserInputDTO = getCreateUserInputDTO();
    const createUserLogin: string = createUserData.login;
    const createUserPassword: string = createUserData.password;
    const createdUser: UserOutputDTO = await createUser(app, createUserData);
    const createdUserId: string = createdUser.id;
    const loginUserData: LoginDataInputDTO = { loginOrEmail: createUserLogin, password: createUserPassword };

    const {
      refreshToken: oldRefreshToken,
      refreshTokenCookieString,
    }: {
      refreshToken: string;
      refreshTokenCookieString: string;
    } = await loginUserReturnAccessAndRefreshTokens(app, loginUserData);

    const {
      newAccessToken,
      newRefreshToken,
      hasHttpOnly,
      hasSecure,
      hasPath,
    }: {
      newAccessToken: string;
      newRefreshToken: string;
      hasHttpOnly: boolean;
      hasSecure: boolean;
      hasPath: boolean;
    } = await refreshAccessAndRefreshTokens(app, refreshTokenCookieString);

    const decodedNewAccessToken: { userId: string } | null = await jwtAdapter.verifyToken(
      newAccessToken,
      SETTINGS.AT_SECRET!
    );

    const decodedNewRefreshToken: { userId: string } | null = await jwtAdapter.verifyToken(
      newRefreshToken,
      SETTINGS.RT_SECRET!
    );

    expect(typeof newAccessToken).toBe('string');
    expect(typeof newRefreshToken).toBe('string');
    expect(newAccessToken.length).toBeGreaterThan(3);
    expect(newRefreshToken.length).toBeGreaterThan(3);
    expect(hasHttpOnly).toBeTruthy();
    expect(hasSecure).toBeTruthy();
    expect(hasPath).toBeTruthy();
    expect(decodedNewAccessToken).not.toBeNull();
    expect(decodedNewRefreshToken).not.toBeNull();
    expect(decodedNewAccessToken!.userId).toBe(createdUserId);
    expect(decodedNewRefreshToken!.userId).toBe(createdUserId);
    const oldRefreshTokenDB: RefreshTokenDBType | null = await authRepository.findRT(oldRefreshToken);
    expect(oldRefreshTokenDB).not.toBeNull();
    expect(oldRefreshTokenDB?.blacklisted).toBeTruthy();
  });

  it('✅ 004 should revoke a valid refresh token; POST /api/auth/logout', async () => {
    const createUserData: CreateUserInputDTO = getCreateUserInputDTO();
    const createUserLogin: string = createUserData.login;
    const createUserPassword: string = createUserData.password;
    await createUser(app, createUserData);
    const loginUserData: LoginDataInputDTO = { loginOrEmail: createUserLogin, password: createUserPassword };

    const {
      refreshToken: oldRefreshToken,
      refreshTokenCookieString,
    }: {
      refreshToken: string;
      refreshTokenCookieString: string;
    } = await loginUserReturnAccessAndRefreshTokens(app, loginUserData);

    await revokeRefreshToken(app, refreshTokenCookieString);

    const oldRefreshTokenDB: RefreshTokenDBType | null = await authRepository.findRT(oldRefreshToken);
    expect(oldRefreshTokenDB).not.toBeNull();
    expect(oldRefreshTokenDB?.blacklisted).toBeTruthy();
  });
});
