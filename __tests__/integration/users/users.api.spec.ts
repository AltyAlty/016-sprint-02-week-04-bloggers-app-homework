import 'dotenv/config';
import { SETTINGS } from '../../../src/core/settings/settings';
import { UserOutputDTO } from '../../../src/users/routes/output-dto/user.output-dto';
import { createUser } from '../../utils/users/create-user';
import { doBeforeTests, doBeforeTestsWithMongoMemoryServer } from '../../utils/common/do-before-tests';
import { getUsersList } from '../../utils/users/get-users-list';
import { PaginatedUsersListOutputDTO } from '../../../src/users/routes/output-dto/paginated-users-list.output-dto';
import { deleteUserById } from '../../utils/users/delete-user-by-id';
import { PostOutputDTO } from '../../../src/posts/routes/output-dto/post.output-dto';
import { createPost } from '../../utils/posts/create-post';
import { CommentOutputDTO } from '../../../src/comments/routes/output-dto/comment.output-dto';
import { createCommentInPost } from '../../utils/posts/create-comment-in-post';
import { HttpStatuses } from '../../../src/core/types/http-statuses';
import { CreateUserInputDTO } from '../../../src/users/routes/input-dto/create-user.input-dto';
import { getCreateUserInputDTO } from '../../utils/users/get-create-user-input-dto';
import { loginUserReturnAccessToken } from '../../utils/auth/login-user-return-access-token';
import { getPostById } from '../../utils/posts/get-post-by-id';
import { getCommentsListByPostId } from '../../utils/posts/get-comments-list-by-post-id';
import { getCommentById } from '../../utils/comments/get-comment-by-id';
import { validUserData, validUsersPaginationSettings } from '../../test-data/test-data';
import { PaginatedCommentsListOutputDTO } from '../../../src/comments/routes/output-dto/paginated-comments-list.output-dto';

describe('Users API', () => {
  // const app = doBeforeTests();
  const app = doBeforeTestsWithMongoMemoryServer();

  it('✅ 001 should create a user; POST /api/users', async () => {
    const createdUser: UserOutputDTO = await createUser(app);

    const getUsersListResponse: PaginatedUsersListOutputDTO = await getUsersList(app);
    expect(getUsersListResponse.items).toBeInstanceOf(Array);
    expect(getUsersListResponse.items.length).toBe(1);
    expect(getUsersListResponse.totalCount).toBe(1);
    expect(getUsersListResponse.items[0]).toEqual(createdUser);
  });

  it('✅ 002 should return a list of users; GET /api/users', async () => {
    await Promise.all([createUser(app), createUser(app)]);

    const getUsersListResponse: PaginatedUsersListOutputDTO = await getUsersList(app);

    expect(getUsersListResponse.items).toBeInstanceOf(Array);
    expect(getUsersListResponse.items.length).toBe(2);
    expect(getUsersListResponse.totalCount).toBe(2);
  });

  it('✅ 003 should return a list of users when valid pagination settings passed; GET /api/users', async () => {
    const url: string = `${SETTINGS.USERS_PATH}?pageSize=${validUsersPaginationSettings.pageSize}&pageNumber=${validUsersPaginationSettings.pageNumber}&searchLoginTerm=${validUsersPaginationSettings.searchLoginTerm}&searchEmailTerm=${validUsersPaginationSettings.searchEmailTerm}&sortDirection=${validUsersPaginationSettings.sortDirection}&sortBy=${validUsersPaginationSettings.sortBy}`;

    await Promise.all([
      createUser(app, validUserData.data_01),
      createUser(app, validUserData.data_02),
      createUser(app, validUserData.data_03),
      createUser(app, validUserData.data_04),
      createUser(app, validUserData.data_05),
      createUser(app, validUserData.data_06),
    ]);

    const getUsersListResponse: PaginatedUsersListOutputDTO = await getUsersList(app, url);

    expect(getUsersListResponse.items).toBeInstanceOf(Array);
    expect(getUsersListResponse.items.length).toBe(3);
    expect(getUsersListResponse.totalCount).toBe(3);
    expect(getUsersListResponse.items[0].login).toBe(validUserData.data_06.login);
    expect(getUsersListResponse.items[1].login).toBe(validUserData.data_04.login);
    expect(getUsersListResponse.items[2].login).toBe(validUserData.data_03.login);
  });

  it('✅ 004 should delete a user by ID; DELETE /api/users/:id', async () => {
    const createdUser: UserOutputDTO = await createUser(app);
    const createdUserId: string = createdUser.id;

    await deleteUserById(app, createdUserId);

    const getUsersListResponse: PaginatedUsersListOutputDTO = await getUsersList(app);
    expect(getUsersListResponse.items).toBeInstanceOf(Array);
    expect(getUsersListResponse.items.length).toBe(0);
    expect(getUsersListResponse.totalCount).toBe(0);
  });

  it('✅ 005 should delete a user with their comments by ID; DELETE /api/users/:id', async () => {
    const createdPost: PostOutputDTO = await createPost(app);
    const createdPostId: string = createdPost.id;
    const createUserData: CreateUserInputDTO = getCreateUserInputDTO();
    const createdUser: UserOutputDTO = await createUser(app, createUserData);
    const createdUserId: string = createdUser.id;

    const accessToken: string = await loginUserReturnAccessToken(app, {
      loginOrEmail: createUserData.login,
      password: createUserData.password,
    });

    const createdComment_01: CommentOutputDTO = await createCommentInPost(app, createdPostId, accessToken);
    const createdComment_02: CommentOutputDTO = await createCommentInPost(app, createdPostId, accessToken);
    const createdCommentId_01: string = createdComment_01.id;
    const createdCommentId_02: string = createdComment_02.id;
    const testStatus: HttpStatuses = HttpStatuses.NotFound_404;

    await deleteUserById(app, createdUserId);

    const getUsersListResponse: PaginatedUsersListOutputDTO = await getUsersList(app);
    expect(getUsersListResponse.items).toBeInstanceOf(Array);
    expect(getUsersListResponse.items.length).toBe(0);
    expect(getUsersListResponse.totalCount).toBe(0);
    await getPostById(app, createdPostId);
    await getCommentById(app, createdCommentId_01, testStatus);
    await getCommentById(app, createdCommentId_02, testStatus);

    const getCommentsListByPostIdResponse: PaginatedCommentsListOutputDTO = await getCommentsListByPostId(
      app,
      createdPostId
    );

    expect(getCommentsListByPostIdResponse.items).toBeInstanceOf(Array);
    expect(getCommentsListByPostIdResponse.items.length).toBe(0);
    expect(getCommentsListByPostIdResponse.totalCount).toBe(0);
  });
});
