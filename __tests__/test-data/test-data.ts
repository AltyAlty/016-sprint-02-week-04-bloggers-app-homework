export const validBlogsPaginationSettings = {
  pageSize: 5,
  pageNumber: 1,
  searchNameTerm: 'blog',
  sortDirection: 'asc',
  sortBy: 'name',
};

export const invalidBlogsPaginationSettings = {
  pageSize: 101,
  pageNumber: -1,
  sortDirection: 'cas',
  sortBy: 'shortDescription',
};

export const invalidBlogIds = {
  id_01: 'ABC',
  id_02: 2,
  id_03: null,
  id_04: '   ',
};

export const validBlogNames = {
  name_01: 'blog name 01',
  name_02: 'blog name 02',
  name_03: 'blog name 03',
  name_04: 'blog name 04',
  name_05: 'blog name 05',
  name_06: 'blog name 06',
};

export const invalidBlogNames = {
  name_01: '',
  name_02: '   ',
  name_03: '0123456789111111',
  name_04: null,
};

export const invalidBlogDescriptions = {
  description_01: '',
  description_02: '   ',
  description_03: null,
};

export const invalidBlogWebsiteUrls = {
  websiteUrl_01: '',
  websiteUrl_02: '   ',
  websiteUrl_03: 'www.websiteurl01.com/blog-01',
  websiteUrl_04: null,
};

/*--------------------------------------------------------------------------------------------------------------------*/

export const validPostsPaginationSettings = {
  pageSize: 5,
  pageNumber: 1,
  sortDirection: 'asc',
  sortBy: 'title',
};

export const invalidPostsPaginationSettings = {
  pageSize: 101,
  pageNumber: -1,
  sortDirection: 'cas',
  sortBy: 'description',
};

export const invalidPostIds = {
  id_01: 'ABC',
  id_02: 2,
  id_03: null,
  id_04: '   ',
};

export const invalidPostTitles = {
  title_01: '',
  title_02: '   ',
  title_03: '0123456789012345678901234567890',
  title_04: '012345678901234567890123456789000000',
  title_05: null,
};

export const invalidPostShortDescriptions = {
  shortDescription_01: '',
  shortDescription_02: '   ',
  shortDescription_03: null,
};

export const invalidPostContents = {
  content_01: '',
  content_02: '   ',
  content_03: null,
};

/*--------------------------------------------------------------------------------------------------------------------*/

export const validCommentsPaginationSettings = {
  pageSize: 5,
  pageNumber: 1,
  sortDirection: 'asc',
  sortBy: 'content',
};

export const invalidCommentsPaginationSettings = {
  pageSize: 101,
  pageNumber: -1,
  sortDirection: 'cas',
  sortBy: 'description',
};

export const invalidCommentIds = {
  id_01: 'ABC',
  id_02: 2,
  id_03: null,
};

export const invalidCommentContents = {
  content_01: 'qwe123zxc',
  content_02: '',
  content_03: '   ',
  content_04: 'ABC',
  content_05: '1234567890',
  content_06: [],
  content_07: {},
  content_08: null,
  content_09: undefined,
  content_10: 1234567890,
};

/*--------------------------------------------------------------------------------------------------------------------*/

export const validUsersPaginationSettings = {
  pageSize: 5,
  pageNumber: 1,
  searchLoginTerm: 'i',
  searchEmailTerm: 'abc',
  sortDirection: 'asc',
  sortBy: 'login',
};

export const invalidUsersPaginationSettings = {
  pageSize: 101,
  pageNumber: -1,
  sortDirection: 'cas',
  sortBy: 'name',
};

export const validUserData = {
  data_01: { login: 'John', email: 'moon@example.com' },
  data_02: { login: 'Abby', email: 'earth@example.com' },
  data_03: { login: 'Mike', email: 'pluto@example.com' },
  data_04: { login: 'Jim', email: 'mercury@example.abc' },
  data_05: { login: 'Kate', email: 'venus@example.com' },
  data_06: { login: 'Billy', email: 'satrun@example.abc' },
};

export const invalidUserLogins = {
  login_01: '',
  login_02: '   ',
  login_03: '0123456789111111',
  login_04: '!@#$%^&*()',
  login_05: 'ab',
  login_06: null,
};

export const invalidUserEmails = {
  email_01: '',
  email_02: '   ',
  email_03: 'user#example.com',
  email_04: 'fd2xny8xnf',
  email_05: null,
};

export const invalidUserLoginsOrEmails = {
  loginOrEmail_01: '',
  loginOrEmail_02: '   ',
  loginOrEmail_03: null,
};

export const invalidUserPasswords = {
  password_01: '',
  password_02: '   ',
  password_03: '12345',
  password_04: '012345678901234567890',
  password_05: '01234567890123456789000000',
  password_06: null,
};

export const invalidUserIds = {
  id_01: 'ABC',
  id_02: 2,
  id_03: null,
};

/*--------------------------------------------------------------------------------------------------------------------*/

export const invalidAccessTokens = {
  AT_01: '',
  AT_02: '   ',
  AT_03: 'token',
  AT_04: 2,
  AT_05: null,
  AT_06: undefined,
  AT_07: [],
  AT_08: {},
};

export const invalidRefreshTokens = {
  RT_01: '',
  RT_02: '   ',
  RT_03: 'token',
  RT_04: 2,
  RT_05: null,
  RT_06: undefined,
  RT_07: [],
  RT_08: {},
};

export const invalidConfirmationCodes = {
  code_01: '',
  code_02: '   ',
  code_03: '0123456789111111',
  code_04: '!@#$%^&*()',
  code_05: 'ab',
  code_06: null,
  code_07: undefined,
  code_08: 1234567890,
};
