import 'dotenv/config';
import { HttpStatuses } from '../../../src/core/types/http-statuses';
import { SETTINGS } from '../../../src/core/settings/settings';
import { createBlog } from '../../utils/blogs/create-blog';
import { getBlogById } from '../../utils/blogs/get-blog-by-id';
import { BlogOutputDTO } from '../../../src/blogs/routes/output-dto/blog.output-dto';
import { getBlogsList } from '../../utils/blogs/get-blogs-list';
import { getPostsListByBlogId } from '../../utils/blogs/get-posts-list-by-blog-id';
import { PaginatedPostsListOutputDTO } from '../../../src/posts/routes/output-dto/paginated-posts-list.output-dto';
import { PaginatedBlogsListOutputDTO } from '../../../src/blogs/routes/output-dto/paginated-blogs-list.output-dto';
import { createPostInBlog } from '../../utils/blogs/create-post-in-blog';
import { updateBlogById } from '../../utils/blogs/update-blog-by-id';
import { deleteBlogById } from '../../utils/blogs/delete-blog-by-id';
import { doBeforeTests, doBeforeTestsWithMongoMemoryServer } from '../../utils/common/do-before-tests';
import {
  invalidBlogDescriptions,
  invalidBlogIds,
  invalidBlogNames,
  invalidBlogsPaginationSettings,
  invalidBlogWebsiteUrls,
  invalidPostContents,
  invalidPostShortDescriptions,
  invalidPostsPaginationSettings,
  invalidPostTitles,
  validBlogsPaginationSettings,
  validPostsPaginationSettings,
} from '../../test-data/test-data';

describe('Blogs API validation', () => {
  // const app = doBeforeTests();
  const app = doBeforeTestsWithMongoMemoryServer();

  it('❌ 001 should not create a blog without proper basic authorization; POST /api/blogs', async () => {
    await createBlog(app, undefined, HttpStatuses.Unauthorized_401, 'token');

    const getBlogsListResponse: PaginatedBlogsListOutputDTO = await getBlogsList(app);
    expect(getBlogsListResponse.items).toBeInstanceOf(Array);
    expect(getBlogsListResponse.items.length).toBe(0);
    expect(getBlogsListResponse.totalCount).toBe(0);
  });

  it('❌ 002 should not create a blog when an invalid body passed; POST /api/blogs', async () => {
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const createBlogResponse_01: any = await createBlog(app, { name: invalidBlogNames.name_01 }, testStatus);
    const createBlogResponse_02: any = await createBlog(app, { name: invalidBlogNames.name_02 }, testStatus);
    const createBlogResponse_03: any = await createBlog(app, { name: invalidBlogNames.name_03 }, testStatus);
    const createBlogResponse_04: any = await createBlog(app, { name: invalidBlogNames.name_04 }, testStatus);

    const createBlogResponse_05: any = await createBlog(
      app,
      { description: invalidBlogDescriptions.description_01 },
      testStatus
    );

    const createBlogResponse_06: any = await createBlog(
      app,
      { description: invalidBlogDescriptions.description_02 },
      testStatus
    );

    const createBlogResponse_07: any = await createBlog(
      app,
      { description: invalidBlogDescriptions.description_03 },
      testStatus
    );

    const createBlogResponse_08: any = await createBlog(
      app,
      { websiteUrl: invalidBlogWebsiteUrls.websiteUrl_01 },
      testStatus
    );

    const createBlogResponse_09: any = await createBlog(
      app,
      { websiteUrl: invalidBlogWebsiteUrls.websiteUrl_02 },
      testStatus
    );

    const createBlogResponse_10: any = await createBlog(
      app,
      { websiteUrl: invalidBlogWebsiteUrls.websiteUrl_03 },
      testStatus
    );

    const createBlogResponse_11: any = await createBlog(
      app,
      { websiteUrl: invalidBlogWebsiteUrls.websiteUrl_04 },
      testStatus
    );

    const getBlogsListResponse: PaginatedBlogsListOutputDTO = await getBlogsList(app);
    expect(getBlogsListResponse.items).toBeInstanceOf(Array);
    expect(getBlogsListResponse.items.length).toBe(0);
    expect(getBlogsListResponse.totalCount).toBe(0);
    expect(createBlogResponse_01.errorsMessages[0].field).toBe('name');
    expect(createBlogResponse_01.errorsMessages[0].message).toBe('Field "name" must not be empty');
    expect(createBlogResponse_02.errorsMessages[0].field).toBe('name');
    expect(createBlogResponse_02.errorsMessages[0].message).toBe('Field "name" must not be empty');
    expect(createBlogResponse_03.errorsMessages[0].field).toBe('name');
    expect(createBlogResponse_03.errorsMessages[0].message).toBe('Field "name" must be between 1 and 15 characters');
    expect(createBlogResponse_04.errorsMessages[0].field).toBe('name');
    expect(createBlogResponse_04.errorsMessages[0].message).toBe('Field "name" must be a string');
    expect(createBlogResponse_05.errorsMessages[0].field).toBe('description');
    expect(createBlogResponse_05.errorsMessages[0].message).toBe('Field "description" must not be empty');
    expect(createBlogResponse_06.errorsMessages[0].field).toBe('description');
    expect(createBlogResponse_06.errorsMessages[0].message).toBe('Field "description" must not be empty');
    expect(createBlogResponse_07.errorsMessages[0].field).toBe('description');
    expect(createBlogResponse_07.errorsMessages[0].message).toBe('Field "description" must be a string');
    expect(createBlogResponse_08.errorsMessages[0].field).toBe('websiteUrl');
    expect(createBlogResponse_08.errorsMessages[0].message).toBe('Field "websiteUrl" must not be empty');
    expect(createBlogResponse_09.errorsMessages[0].field).toBe('websiteUrl');
    expect(createBlogResponse_09.errorsMessages[0].message).toBe('Field "websiteUrl" must not be empty');
    expect(createBlogResponse_10.errorsMessages[0].field).toBe('websiteUrl');
    expect(createBlogResponse_10.errorsMessages[0].message).toBe('Field "websiteUrl" is invalid');
    expect(createBlogResponse_11.errorsMessages[0].field).toBe('websiteUrl');
    expect(createBlogResponse_11.errorsMessages[0].message).toBe('Field "websiteUrl" must be a string');
  });

  it('❌ 003 should not return a blog by invalid ID; GET /api/blogs/:id', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const getBlogByIdResponse_01: any = await getBlogById(app, invalidBlogIds.id_01, testStatus);
    const getBlogByIdResponse_02: any = await getBlogById(app, invalidBlogIds.id_02, testStatus);
    const getBlogByIdResponse_03: any = await getBlogById(app, invalidBlogIds.id_03, testStatus);

    const getBlogByIdResponse_04: BlogOutputDTO = await getBlogById(app, createdBlogId);
    expect(getBlogByIdResponse_04).toEqual(createdBlog);
    expect(getBlogByIdResponse_01.errorsMessages[0].field).toBe('id');
    expect(getBlogByIdResponse_01.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
    expect(getBlogByIdResponse_02.errorsMessages[0].field).toBe('id');
    expect(getBlogByIdResponse_03.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
    expect(getBlogByIdResponse_03.errorsMessages[0].field).toBe('id');
    expect(getBlogByIdResponse_03.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
  });

  it('❌ 004 should not return a list of blogs when invalid pagination settings passed; GET /api/blogs', async () => {
    const validUrl: string = `${SETTINGS.BLOGS_PATH}?pageSize=${validBlogsPaginationSettings.pageSize}&pageNumber=${validBlogsPaginationSettings.pageNumber}&sortDirection=${validBlogsPaginationSettings.sortDirection}&sortBy=${validBlogsPaginationSettings.sortBy}`;
    const invalidUrl_01: string = `${SETTINGS.BLOGS_PATH}?pageSize=${invalidBlogsPaginationSettings.pageSize}&pageNumber=${validBlogsPaginationSettings.pageNumber}&sortDirection=${validBlogsPaginationSettings.sortDirection}&sortBy=${validBlogsPaginationSettings.sortBy}`;
    const invalidUrl_02: string = `${SETTINGS.BLOGS_PATH}?pageSize=${validBlogsPaginationSettings.pageSize}&pageNumber=${invalidBlogsPaginationSettings.pageNumber}&sortDirection=${validBlogsPaginationSettings.sortDirection}&sortBy=${validBlogsPaginationSettings.sortBy}`;
    const invalidUrl_03: string = `${SETTINGS.BLOGS_PATH}?pageSize=${validBlogsPaginationSettings.pageSize}&pageNumber=${validBlogsPaginationSettings.pageNumber}&sortDirection=${invalidBlogsPaginationSettings.sortDirection}&sortBy=${validBlogsPaginationSettings.sortBy}`;
    const invalidUrl_04: string = `${SETTINGS.BLOGS_PATH}?pageSize=${validBlogsPaginationSettings.pageSize}&pageNumber=${validBlogsPaginationSettings.pageNumber}&sortDirection=${validBlogsPaginationSettings.sortDirection}&sortBy=${invalidBlogsPaginationSettings.sortBy}`;
    await Promise.all([createBlog(app), createBlog(app)]);
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const getBlogsListResponse_01: any = await getBlogsList(app, invalidUrl_01, testStatus);
    const getBlogsListResponse_02: any = await getBlogsList(app, invalidUrl_02, testStatus);
    const getBlogsListResponse_03: any = await getBlogsList(app, invalidUrl_03, testStatus);
    const getBlogsListResponse_04: any = await getBlogsList(app, invalidUrl_04, testStatus);

    const getBlogsListResponse_05: PaginatedBlogsListOutputDTO = await getBlogsList(app, validUrl);
    expect(getBlogsListResponse_05.items).toBeInstanceOf(Array);
    expect(getBlogsListResponse_05.items.length).toBe(2);
    expect(getBlogsListResponse_05.totalCount).toBe(2);
    expect(getBlogsListResponse_01.errorsMessages[0].field).toBe('pageSize');

    expect(getBlogsListResponse_01.errorsMessages[0].message).toBe(
      'Field "pageSize" must be between 1 and 100 characters'
    );

    expect(getBlogsListResponse_02.errorsMessages[0].field).toBe('pageNumber');
    expect(getBlogsListResponse_02.errorsMessages[0].message).toBe('Field "pageNumber" must be a positive integer');
    expect(getBlogsListResponse_03.errorsMessages[0].field).toBe('sortDirection');
    expect(getBlogsListResponse_03.errorsMessages[0].message).toBe('Field "sortDirection" must be: asc, desc');
    expect(getBlogsListResponse_04.errorsMessages[0].field).toBe('sortBy');

    expect(getBlogsListResponse_04.errorsMessages[0].message).toBe(
      'Field "sortBy" must be: createdAt, name, description, websiteUrl'
    );
  });

  it('❌ 005 should not update a blog by ID without proper basic authorization; PUT /api/blogs/:id', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;

    await updateBlogById(app, createdBlogId, undefined, HttpStatuses.Unauthorized_401, 'token');

    const getBlogByIdResponse: BlogOutputDTO = await getBlogById(app, createdBlogId);
    expect(getBlogByIdResponse).toEqual(createdBlog);
  });

  it('❌ 006 should not update a blog by invalid ID; PUT /api/blogs/:id', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const updateBlogByIdResponse_01: any = await updateBlogById(app, invalidBlogIds.id_01, undefined, testStatus);
    const updateBlogByIdResponse_02: any = await updateBlogById(app, invalidBlogIds.id_02, undefined, testStatus);
    const updateBlogByIdResponse_03: any = await updateBlogById(app, invalidBlogIds.id_03, undefined, testStatus);

    const getBlogByIdResponse: BlogOutputDTO = await getBlogById(app, createdBlogId);
    expect(getBlogByIdResponse).toEqual(createdBlog);
    expect(updateBlogByIdResponse_01.errorsMessages[0].field).toBe('id');
    expect(updateBlogByIdResponse_01.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
    expect(updateBlogByIdResponse_02.errorsMessages[0].field).toBe('id');
    expect(updateBlogByIdResponse_02.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
    expect(updateBlogByIdResponse_03.errorsMessages[0].field).toBe('id');
    expect(updateBlogByIdResponse_03.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
  });

  it('❌ 007 should not update a blog by ID when an invalid body passed; PUT /api/blogs/:id', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const updateBlogByIdResponse_01: any = await updateBlogById(
      app,
      createdBlogId,
      { name: invalidBlogNames.name_01 },
      testStatus
    );

    const updateBlogByIdResponse_02: any = await updateBlogById(
      app,
      createdBlogId,
      { name: invalidBlogNames.name_02 },
      testStatus
    );

    const updateBlogByIdResponse_03: any = await updateBlogById(
      app,
      createdBlogId,
      { name: invalidBlogNames.name_03 },
      testStatus
    );

    const updateBlogByIdResponse_04: any = await updateBlogById(
      app,
      createdBlogId,
      { name: invalidBlogNames.name_04 },
      testStatus
    );

    const updateBlogByIdResponse_05: any = await updateBlogById(
      app,
      createdBlogId,
      { description: invalidBlogDescriptions.description_01 },
      testStatus
    );

    const updateBlogByIdResponse_06: any = await updateBlogById(
      app,
      createdBlogId,
      { description: invalidBlogDescriptions.description_02 },
      testStatus
    );

    const updateBlogByIdResponse_07: any = await updateBlogById(
      app,
      createdBlogId,
      { description: invalidBlogDescriptions.description_03 },
      testStatus
    );

    const updateBlogByIdResponse_08: any = await updateBlogById(
      app,
      createdBlogId,
      { websiteUrl: invalidBlogWebsiteUrls.websiteUrl_01 },
      testStatus
    );

    const updateBlogByIdResponse_09: any = await updateBlogById(
      app,
      createdBlogId,
      { websiteUrl: invalidBlogWebsiteUrls.websiteUrl_02 },
      testStatus
    );

    const updateBlogByIdResponse_10: any = await updateBlogById(
      app,
      createdBlogId,
      { websiteUrl: invalidBlogWebsiteUrls.websiteUrl_03 },
      testStatus
    );

    const updateBlogByIdResponse_11: any = await updateBlogById(
      app,
      createdBlogId,
      { websiteUrl: invalidBlogWebsiteUrls.websiteUrl_04 },
      testStatus
    );

    const getBlogByIdResponse: BlogOutputDTO = await getBlogById(app, createdBlogId);
    expect(getBlogByIdResponse).toEqual(createdBlog);
    expect(updateBlogByIdResponse_01.errorsMessages[0].field).toBe('name');
    expect(updateBlogByIdResponse_01.errorsMessages[0].message).toBe('Field "name" must not be empty');
    expect(updateBlogByIdResponse_02.errorsMessages[0].field).toBe('name');
    expect(updateBlogByIdResponse_02.errorsMessages[0].message).toBe('Field "name" must not be empty');
    expect(updateBlogByIdResponse_03.errorsMessages[0].field).toBe('name');

    expect(updateBlogByIdResponse_03.errorsMessages[0].message).toBe(
      'Field "name" must be between 1 and 15 characters'
    );

    expect(updateBlogByIdResponse_04.errorsMessages[0].field).toBe('name');
    expect(updateBlogByIdResponse_04.errorsMessages[0].message).toBe('Field "name" must be a string');
    expect(updateBlogByIdResponse_05.errorsMessages[0].field).toBe('description');
    expect(updateBlogByIdResponse_05.errorsMessages[0].message).toBe('Field "description" must not be empty');
    expect(updateBlogByIdResponse_06.errorsMessages[0].field).toBe('description');
    expect(updateBlogByIdResponse_06.errorsMessages[0].message).toBe('Field "description" must not be empty');
    expect(updateBlogByIdResponse_07.errorsMessages[0].field).toBe('description');
    expect(updateBlogByIdResponse_07.errorsMessages[0].message).toBe('Field "description" must be a string');
    expect(updateBlogByIdResponse_08.errorsMessages[0].field).toBe('websiteUrl');
    expect(updateBlogByIdResponse_08.errorsMessages[0].message).toBe('Field "websiteUrl" must not be empty');
    expect(updateBlogByIdResponse_09.errorsMessages[0].field).toBe('websiteUrl');
    expect(updateBlogByIdResponse_09.errorsMessages[0].message).toBe('Field "websiteUrl" must not be empty');
    expect(updateBlogByIdResponse_10.errorsMessages[0].field).toBe('websiteUrl');
    expect(updateBlogByIdResponse_10.errorsMessages[0].message).toBe('Field "websiteUrl" is invalid');
    expect(updateBlogByIdResponse_11.errorsMessages[0].field).toBe('websiteUrl');
    expect(updateBlogByIdResponse_11.errorsMessages[0].message).toBe('Field "websiteUrl" must be a string');
  });

  it('❌ 008 should not delete a blog by ID without proper basic authorization; DELETE /api/blogs/:id', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;

    await deleteBlogById(app, createdBlogId, HttpStatuses.Unauthorized_401, 'token');

    const getBlogByIdResponse: BlogOutputDTO = await getBlogById(app, createdBlogId);
    expect(getBlogByIdResponse).toEqual(createdBlog);
  });

  it('❌ 009 should not delete a blog by invalid ID; DELETE /api/blogs/:id', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const deleteBlogByIdResponse_01: any = await deleteBlogById(app, invalidBlogIds.id_01, testStatus);
    const deleteBlogByIdResponse_02: any = await deleteBlogById(app, invalidBlogIds.id_02, testStatus);
    const deleteBlogByIdResponse_03: any = await deleteBlogById(app, invalidBlogIds.id_03, testStatus);

    const getBlogByIdResponse: BlogOutputDTO = await getBlogById(app, createdBlogId);
    expect(getBlogByIdResponse).toEqual(createdBlog);
    expect(deleteBlogByIdResponse_01.errorsMessages[0].field).toBe('id');
    expect(deleteBlogByIdResponse_01.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
    expect(deleteBlogByIdResponse_02.errorsMessages[0].field).toBe('id');
    expect(deleteBlogByIdResponse_02.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
    expect(deleteBlogByIdResponse_03.errorsMessages[0].field).toBe('id');
    expect(deleteBlogByIdResponse_03.errorsMessages[0].message).toBe('Field "id" must be an ObjectId');
  });

  it('❌ 010 should not create a post for a blog by ID without proper basic authorization; POST /api/blogs/:blogId/posts', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;

    await createPostInBlog(app, createdBlogId, undefined, HttpStatuses.Unauthorized_401, 'token');

    const getPostsListByBlogIdResponse: PaginatedPostsListOutputDTO = await getPostsListByBlogId(app, createdBlogId);
    expect(getPostsListByBlogIdResponse.items).toBeInstanceOf(Array);
    expect(getPostsListByBlogIdResponse.items.length).toBe(0);
    expect(getPostsListByBlogIdResponse.totalCount).toBe(0);
  });

  it('❌ 011 should not create a post for a blog by invalid ID; POST /api/blogs/:blogId/posts', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const createPostInBlogResponse_01: any = await createPostInBlog(app, invalidBlogIds.id_01, undefined, testStatus);
    const createPostInBlogResponse_02: any = await createPostInBlog(app, invalidBlogIds.id_02, undefined, testStatus);
    const createPostInBlogResponse_03: any = await createPostInBlog(app, invalidBlogIds.id_03, undefined, testStatus);
    const createPostInBlogResponse_04: any = await createPostInBlog(app, invalidBlogIds.id_04, undefined, testStatus);

    const getPostsListByBlogIdResponse: PaginatedPostsListOutputDTO = await getPostsListByBlogId(app, createdBlogId);
    expect(getPostsListByBlogIdResponse.items).toBeInstanceOf(Array);
    expect(getPostsListByBlogIdResponse.items.length).toBe(0);
    expect(getPostsListByBlogIdResponse.totalCount).toBe(0);
    expect(createPostInBlogResponse_01.errorsMessages[0].field).toBe('blogId');
    expect(createPostInBlogResponse_01.errorsMessages[0].message).toBe('Field "blogId" must be an ObjectId');
    expect(createPostInBlogResponse_02.errorsMessages[0].field).toBe('blogId');
    expect(createPostInBlogResponse_02.errorsMessages[0].message).toBe('Field "blogId" must be an ObjectId');
    expect(createPostInBlogResponse_03.errorsMessages[0].field).toBe('blogId');
    expect(createPostInBlogResponse_03.errorsMessages[0].message).toBe('Field "blogId" must be an ObjectId');
    expect(createPostInBlogResponse_04.errorsMessages[0].field).toBe('blogId');
    expect(createPostInBlogResponse_04.errorsMessages[0].message).toBe('Field "blogId" must not be empty');
  });

  it('❌ 012 should not create a post for a blog by ID when an invalid body passed; POST /api/blogs/:blogId/posts', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const createPostInBlogResponse_01: any = await createPostInBlog(
      app,
      createdBlogId,
      { title: invalidPostTitles.title_01 },
      testStatus
    );

    const createPostInBlogResponse_02: any = await createPostInBlog(
      app,
      createdBlogId,
      { title: invalidPostTitles.title_02 },
      testStatus
    );

    const createPostInBlogResponse_03: any = await createPostInBlog(
      app,
      createdBlogId,
      { title: invalidPostTitles.title_03 },
      testStatus
    );

    const createPostInBlogResponse_04: any = await createPostInBlog(
      app,
      createdBlogId,
      { title: invalidPostTitles.title_04 },
      testStatus
    );

    const createPostInBlogResponse_05: any = await createPostInBlog(
      app,
      createdBlogId,
      { title: invalidPostTitles.title_05 },
      testStatus
    );

    const createPostInBlogResponse_06: any = await createPostInBlog(
      app,
      createdBlogId,
      { shortDescription: invalidPostShortDescriptions.shortDescription_01 },
      testStatus
    );

    const createPostInBlogResponse_07: any = await createPostInBlog(
      app,
      createdBlogId,
      { shortDescription: invalidPostShortDescriptions.shortDescription_02 },
      testStatus
    );

    const createPostInBlogResponse_08: any = await createPostInBlog(
      app,
      createdBlogId,
      { shortDescription: invalidPostShortDescriptions.shortDescription_03 },
      testStatus
    );

    const createPostInBlogResponse_09: any = await createPostInBlog(
      app,
      createdBlogId,
      { content: invalidPostContents.content_01 },
      testStatus
    );

    const createPostInBlogResponse_10: any = await createPostInBlog(
      app,
      createdBlogId,
      { content: invalidPostContents.content_02 },
      testStatus
    );

    const createPostInBlogResponse_11: any = await createPostInBlog(
      app,
      createdBlogId,
      { content: invalidPostContents.content_03 },
      testStatus
    );

    const getPostsListByBlogIdResponse: PaginatedPostsListOutputDTO = await getPostsListByBlogId(app, createdBlogId);
    expect(getPostsListByBlogIdResponse.items).toBeInstanceOf(Array);
    expect(getPostsListByBlogIdResponse.items.length).toBe(0);
    expect(getPostsListByBlogIdResponse.totalCount).toBe(0);
    expect(createPostInBlogResponse_01.errorsMessages[0].field).toBe('title');
    expect(createPostInBlogResponse_01.errorsMessages[0].message).toBe('Field "title" must not be empty');
    expect(createPostInBlogResponse_02.errorsMessages[0].field).toBe('title');

    expect(createPostInBlogResponse_03.errorsMessages[0].message).toBe(
      'Field "title" must be between 1 and 30 characters'
    );

    expect(createPostInBlogResponse_03.errorsMessages[0].field).toBe('title');

    expect(createPostInBlogResponse_03.errorsMessages[0].message).toBe(
      'Field "title" must be between 1 and 30 characters'
    );

    expect(createPostInBlogResponse_04.errorsMessages[0].field).toBe('title');

    expect(createPostInBlogResponse_04.errorsMessages[0].message).toBe(
      'Field "title" must be between 1 and 30 characters'
    );

    expect(createPostInBlogResponse_05.errorsMessages[0].field).toBe('title');
    expect(createPostInBlogResponse_05.errorsMessages[0].message).toBe('Field "title" must be a string');
    expect(createPostInBlogResponse_06.errorsMessages[0].field).toBe('shortDescription');
    expect(createPostInBlogResponse_06.errorsMessages[0].message).toBe('Field "shortDescription" must not be empty');
    expect(createPostInBlogResponse_07.errorsMessages[0].field).toBe('shortDescription');
    expect(createPostInBlogResponse_07.errorsMessages[0].message).toBe('Field "shortDescription" must not be empty');
    expect(createPostInBlogResponse_08.errorsMessages[0].field).toBe('shortDescription');
    expect(createPostInBlogResponse_08.errorsMessages[0].message).toBe('Field "shortDescription" must be a string');
    expect(createPostInBlogResponse_09.errorsMessages[0].field).toBe('content');
    expect(createPostInBlogResponse_09.errorsMessages[0].message).toBe('Field "content" must not be empty');
    expect(createPostInBlogResponse_10.errorsMessages[0].field).toBe('content');
    expect(createPostInBlogResponse_10.errorsMessages[0].message).toBe('Field "content" must not be empty');
    expect(createPostInBlogResponse_11.errorsMessages[0].field).toBe('content');
    expect(createPostInBlogResponse_11.errorsMessages[0].message).toBe('Field "content" must be a string');
  });

  it('❌ 013 should not return a list of posts for a blog by invalid ID; GET /api/blogs/:blogId/posts', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;
    await Promise.all([createPostInBlog(app, createdBlogId), createPostInBlog(app, createdBlogId)]);
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    const getPostsListByBlogIdResponse_01: any = await getPostsListByBlogId(
      app,
      invalidBlogIds.id_01,
      undefined,
      testStatus
    );

    const getPostsListByBlogIdResponse_02: any = await getPostsListByBlogId(
      app,
      invalidBlogIds.id_02,
      undefined,
      testStatus
    );

    const getPostsListByBlogIdResponse_03: any = await getPostsListByBlogId(
      app,
      invalidBlogIds.id_03,
      undefined,
      testStatus
    );

    const getPostsListByBlogIdResponse_04: any = await getPostsListByBlogId(
      app,
      invalidBlogIds.id_04,
      undefined,
      testStatus
    );

    const getPostsListByBlogIdResponse_05: PaginatedPostsListOutputDTO = await getPostsListByBlogId(app, createdBlogId);
    expect(getPostsListByBlogIdResponse_05.items).toBeInstanceOf(Array);
    expect(getPostsListByBlogIdResponse_05.items.length).toBe(2);
    expect(getPostsListByBlogIdResponse_05.totalCount).toBe(2);
    expect(getPostsListByBlogIdResponse_01.errorsMessages[0].field).toBe('blogId');
    expect(getPostsListByBlogIdResponse_01.errorsMessages[0].message).toBe('Field "blogId" must be an ObjectId');
    expect(getPostsListByBlogIdResponse_02.errorsMessages[0].field).toBe('blogId');
    expect(getPostsListByBlogIdResponse_02.errorsMessages[0].message).toBe('Field "blogId" must be an ObjectId');
    expect(getPostsListByBlogIdResponse_03.errorsMessages[0].field).toBe('blogId');
    expect(getPostsListByBlogIdResponse_03.errorsMessages[0].message).toBe('Field "blogId" must be an ObjectId');
    expect(getPostsListByBlogIdResponse_04.errorsMessages[0].field).toBe('blogId');
    expect(getPostsListByBlogIdResponse_04.errorsMessages[0].message).toBe('Field "blogId" must not be empty');
  });

  it('❌ 014 should not return a list of posts for a blog by ID when invalid pagination settings passed; GET /api/blogs/:blogId/posts', async () => {
    const createdBlog: BlogOutputDTO = await createBlog(app);
    const createdBlogId: string = createdBlog.id;
    const validUrl: string = `${SETTINGS.BLOGS_PATH}/${createdBlogId}/posts?pageSize=${validPostsPaginationSettings.pageSize}&pageNumber=${validPostsPaginationSettings.pageNumber}&sortDirection=${validPostsPaginationSettings.sortDirection}&sortBy=${validPostsPaginationSettings.sortBy}`;
    const invalidUrl_01: string = `${SETTINGS.BLOGS_PATH}/${createdBlogId}/posts?pageSize=${invalidPostsPaginationSettings.pageSize}&pageNumber=${validPostsPaginationSettings.pageNumber}&sortDirection=${validPostsPaginationSettings.sortDirection}&sortBy=${validPostsPaginationSettings.sortBy}`;
    const invalidUrl_02: string = `${SETTINGS.BLOGS_PATH}/${createdBlogId}/posts?pageSize=${validPostsPaginationSettings.pageSize}&pageNumber=${invalidPostsPaginationSettings.pageNumber}&sortDirection=${validPostsPaginationSettings.sortDirection}&sortBy=${validPostsPaginationSettings.sortBy}`;
    const invalidUrl_03: string = `${SETTINGS.BLOGS_PATH}/${createdBlogId}/posts?pageSize=${validPostsPaginationSettings.pageSize}&pageNumber=${validPostsPaginationSettings.pageNumber}&sortDirection=${invalidPostsPaginationSettings.sortDirection}&sortBy=${validPostsPaginationSettings.sortBy}`;
    const invalidUrl_04: string = `${SETTINGS.BLOGS_PATH}/${createdBlogId}/posts?pageSize=${validPostsPaginationSettings.pageSize}&pageNumber=${validPostsPaginationSettings.pageNumber}&sortDirection=${validPostsPaginationSettings.sortDirection}&sortBy=${invalidPostsPaginationSettings.sortBy}`;
    const testStatus: HttpStatuses = HttpStatuses.BadRequest_400;

    await Promise.all([
      createPostInBlog(app, createdBlogId),
      createPostInBlog(app, createdBlogId),
      createPostInBlog(app, createdBlogId),
      createPostInBlog(app, createdBlogId),
      createPostInBlog(app, createdBlogId),
      createPostInBlog(app, createdBlogId),
    ]);

    const getPostsListByBlogIdResponse_01: any = await getPostsListByBlogId(
      app,
      createdBlogId,
      invalidUrl_01,
      testStatus
    );

    const getPostsListByBlogIdResponse_02: any = await getPostsListByBlogId(
      app,
      createdBlogId,
      invalidUrl_02,
      testStatus
    );

    const getPostsListByBlogIdResponse_03: any = await getPostsListByBlogId(
      app,
      createdBlogId,
      invalidUrl_03,
      testStatus
    );

    const getPostsListByBlogIdResponse_04: any = await getPostsListByBlogId(
      app,
      createdBlogId,
      invalidUrl_04,
      testStatus
    );

    const getPostsListByBlogIdResponse_05: PaginatedPostsListOutputDTO = await getPostsListByBlogId(
      app,
      createdBlogId,
      validUrl
    );

    expect(getPostsListByBlogIdResponse_05.items).toBeInstanceOf(Array);
    expect(getPostsListByBlogIdResponse_05.items.length).toBe(5);
    expect(getPostsListByBlogIdResponse_05.totalCount).toBe(6);
    expect(getPostsListByBlogIdResponse_01.errorsMessages[0].field).toBe('pageSize');

    expect(getPostsListByBlogIdResponse_01.errorsMessages[0].message).toBe(
      'Field "pageSize" must be between 1 and 100 characters'
    );

    expect(getPostsListByBlogIdResponse_02.errorsMessages[0].field).toBe('pageNumber');

    expect(getPostsListByBlogIdResponse_02.errorsMessages[0].message).toBe(
      'Field "pageNumber" must be a positive integer'
    );

    expect(getPostsListByBlogIdResponse_03.errorsMessages[0].field).toBe('sortDirection');
    expect(getPostsListByBlogIdResponse_03.errorsMessages[0].message).toBe('Field "sortDirection" must be: asc, desc');
    expect(getPostsListByBlogIdResponse_04.errorsMessages[0].field).toBe('sortBy');

    expect(getPostsListByBlogIdResponse_04.errorsMessages[0].message).toBe(
      'Field "sortBy" must be: createdAt, title, shortDescription, content, blogId, blogName'
    );
  });
});
