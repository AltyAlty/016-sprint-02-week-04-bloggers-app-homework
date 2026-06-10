import 'dotenv/config';
import { HttpStatuses } from '../../../src/core/types/http-statuses';
import { createUser } from '../../utils/users/create-user';
import { getCreateUserInputDTO } from '../../utils/users/get-create-user-input-dto';
import { loginUser } from '../../utils/auth/login-user';
import { jwtAdapter } from '../../../src/auth/adapters/jwt.adapter';
import { doBeforeTests, doBeforeTestsWithMongoMemoryServer } from '../../utils/common/do-before-tests';
import { CreateUserInputDTO } from '../../../src/users/routes/input-dto/create-user.input-dto';
import { UserOutputDTO } from '../../../src/users/routes/output-dto/user.output-dto';
import { LoginDataInputDTO } from '../../../src/auth/routes/input-dto/login-data.input-dto';
import { MeOutputDTO } from '../../../src/auth/routes/output-dto/me.output-dto';
import { getAuthDataByAccessToken } from '../../utils/auth/get-auth-data-by-access-token';
import { SETTINGS } from '../../../src/core/settings/settings';
import { invalidAccessTokens, invalidUserLoginsOrEmails, invalidUserPasswords } from '../../test-data/test-data';

describe('Auth API validation', () => {
  // const app = doBeforeTests();
  const app = doBeforeTestsWithMongoMemoryServer();

  it('❌ 001 should not authenticate a user when an invalid body passed; POST /api/auth/login', async () => {
    const validCreateUserData: CreateUserInputDTO = getCreateUserInputDTO();
    const validCreateUserLogin: string = validCreateUserData.login;
    const validCreateUserEmail: string = validCreateUserData.email;
    const validCreateUserPassword: string = validCreateUserData.password;
    const createdUser: UserOutputDTO = await createUser(app, validCreateUserData);
    const createdUserId: string = createdUser.id;
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    await loginUser(app, { loginOrEmail: invalidUserLoginsOrEmails.loginOrEmail_01 }, testStatus);
    await loginUser(app, { loginOrEmail: invalidUserLoginsOrEmails.loginOrEmail_02 }, testStatus);
    await loginUser(app, { loginOrEmail: invalidUserLoginsOrEmails.loginOrEmail_03 }, testStatus);
    await loginUser(app, { password: invalidUserPasswords.password_01 }, testStatus);
    await loginUser(app, { password: invalidUserPasswords.password_02 }, testStatus);
    await loginUser(app, { password: invalidUserPasswords.password_03 }, testStatus);
    await loginUser(app, { password: invalidUserPasswords.password_04 }, testStatus);
    await loginUser(app, { password: invalidUserPasswords.password_05 }, testStatus);
    await loginUser(app, { password: invalidUserPasswords.password_06 }, testStatus);

    const accessToken_01: string = await loginUser(app, {
      loginOrEmail: validCreateUserLogin,
      password: validCreateUserPassword,
    });

    const accessToken_02: string = await loginUser(app, {
      loginOrEmail: validCreateUserEmail,
      password: validCreateUserPassword,
    });

    const decodedToken_01: { userId: string } | null = await jwtAdapter.verifyToken(
      accessToken_01,
      SETTINGS.AT_SECRET!
    );

    const decodedToken_02: { userId: string } | null = await jwtAdapter.verifyToken(
      accessToken_02,
      SETTINGS.AT_SECRET!
    );

    expect(typeof accessToken_01).toBe('string');
    expect(typeof accessToken_02).toBe('string');
    expect(accessToken_01.length).toBeGreaterThan(3);
    expect(accessToken_02.length).toBeGreaterThan(3);
    expect(decodedToken_01).not.toBeNull();
    expect(decodedToken_02).not.toBeNull();
    expect(decodedToken_01!.userId).toBe(createdUserId);
    expect(decodedToken_02!.userId).toBe(createdUserId);
  });

  it('❌ 002 should not authenticate a user without valid credentials; POST /api/auth/login', async () => {
    const createUserData_01: CreateUserInputDTO = getCreateUserInputDTO();

    const createUserData_02: CreateUserInputDTO = {
      login: 'user02',
      password: 'zxc321QWE654',
      email: 'user02@example.com',
    };

    const createUserLogin_01: string = createUserData_01.login;
    const createUserEmail_01: string = createUserData_01.email;
    const createUserPassword_01: string = createUserData_01.password;
    const createUserLogin_02: string = createUserData_02.login;
    const createUserEmail_02: string = createUserData_02.email;
    const createUserPassword_02: string = createUserData_02.password;
    const createdUser_01: UserOutputDTO = await createUser(app, createUserData_01);
    const createdUserId_01: string = createdUser_01.id;
    const createdUser_02: UserOutputDTO = await createUser(app, createUserData_02);
    const createdUserId_02: string = createdUser_02.id;
    const testStatus: HttpStatuses = HttpStatuses.Unauthorized_401;

    await loginUser(app, { loginOrEmail: createUserLogin_02, password: createUserPassword_01 }, testStatus);
    await loginUser(app, { loginOrEmail: createUserEmail_02, password: createUserPassword_01 }, testStatus);
    await loginUser(app, { loginOrEmail: createUserLogin_01, password: createUserPassword_02 }, testStatus);
    await loginUser(app, { loginOrEmail: createUserEmail_01, password: createUserPassword_02 }, testStatus);

    const accessToken_01: string = await loginUser(app, {
      loginOrEmail: createUserLogin_01,
      password: createUserPassword_01,
    });

    const accessToken_02: string = await loginUser(app, {
      loginOrEmail: createUserEmail_01,
      password: createUserPassword_01,
    });

    const accessToken_03: string = await loginUser(app, {
      loginOrEmail: createUserLogin_02,
      password: createUserPassword_02,
    });

    const accessToken_04: string = await loginUser(app, {
      loginOrEmail: createUserEmail_02,
      password: createUserPassword_02,
    });

    const decodedToken_01: { userId: string } | null = await jwtAdapter.verifyToken(
      accessToken_01,
      SETTINGS.AT_SECRET!
    );

    const decodedToken_02: { userId: string } | null = await jwtAdapter.verifyToken(
      accessToken_02,
      SETTINGS.AT_SECRET!
    );

    const decodedToken_03: { userId: string } | null = await jwtAdapter.verifyToken(
      accessToken_03,
      SETTINGS.AT_SECRET!
    );

    const decodedToken_04: { userId: string } | null = await jwtAdapter.verifyToken(
      accessToken_04,
      SETTINGS.AT_SECRET!
    );

    expect(typeof accessToken_01).toBe('string');
    expect(typeof accessToken_02).toBe('string');
    expect(typeof accessToken_03).toBe('string');
    expect(typeof accessToken_04).toBe('string');
    expect(accessToken_01.length).toBeGreaterThan(3);
    expect(accessToken_02.length).toBeGreaterThan(3);
    expect(accessToken_03.length).toBeGreaterThan(3);
    expect(accessToken_04.length).toBeGreaterThan(3);
    expect(decodedToken_01).not.toBeNull();
    expect(decodedToken_02).not.toBeNull();
    expect(decodedToken_03).not.toBeNull();
    expect(decodedToken_04).not.toBeNull();
    expect(decodedToken_01!.userId).toBe(createdUserId_01);
    expect(decodedToken_02!.userId).toBe(createdUserId_01);
    expect(decodedToken_03!.userId).toBe(createdUserId_02);
    expect(decodedToken_04!.userId).toBe(createdUserId_02);
  });

  it('❌ 003 should not return user data without a valid access token; GET /api/auth/login', async () => {
    const createUserData: CreateUserInputDTO = getCreateUserInputDTO();
    const createUserLogin: string = createUserData.login;
    const createUserEmail: string = createUserData.email;
    const createUserPassword: string = createUserData.password;
    const createdUser: UserOutputDTO = await createUser(app, createUserData);
    const loginUserData: LoginDataInputDTO = { loginOrEmail: createUserLogin, password: createUserPassword };
    const accessToken: string = await loginUser(app, loginUserData);
    const testStatus: HttpStatuses = HttpStatuses.Unauthorized_401;

    await getAuthDataByAccessToken(app, invalidAccessTokens.AT_01, testStatus);
    await getAuthDataByAccessToken(app, invalidAccessTokens.AT_02, testStatus);
    await getAuthDataByAccessToken(app, invalidAccessTokens.AT_03, testStatus);
    await getAuthDataByAccessToken(app, invalidAccessTokens.AT_04, testStatus);
    await getAuthDataByAccessToken(app, invalidAccessTokens.AT_05, testStatus);
    await getAuthDataByAccessToken(app, invalidAccessTokens.AT_06, testStatus);
    await getAuthDataByAccessToken(app, invalidAccessTokens.AT_07, testStatus);
    await getAuthDataByAccessToken(app, invalidAccessTokens.AT_08, testStatus);

    const authCreatedUserData: MeOutputDTO = await getAuthDataByAccessToken(app, accessToken);

    expect(authCreatedUserData).toEqual({
      login: createUserLogin,
      email: createUserEmail,
      userId: createdUser.id,
    });
  });
});
