import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';

// Mock JWT guard for testing
export const mockJwtGuard = () => {
  return {
    canActivate: jest.fn(() => true),
  };
};

// Mock roles guard for testing
export const mockRolesGuard = () => {
  return {
    canActivate: jest.fn(() => true),
  };
};

// Helper to create test user with token
export const createTestUser = (role: string = 'user') => {
  return {
    id: '507f1f77bcf86cd799439011',
    email: `test-${role}@ruangdesa.com`,
    fullName: `Test ${role.toUpperCase()}`,
    role,
    isActive: true,
    createdAt: new Date(),
  };
};

// Common test assertions
export const testSuccessResponse = (response: any) => {
  expect(response.status).toBe(200);
  expect(response.body).toBeDefined();
};

export const testCreatedResponse = (response: any) => {
  expect(response.status).toBe(201);
  expect(response.body).toBeDefined();
};

export const testUnauthorizedResponse = (response: any) => {
  expect(response.status).toBe(401);
  expect(response.body.message).toContain('Unauthorized');
};

export const testForbiddenResponse = (response: any) => {
  expect(response.status).toBe(403);
  expect(response.body.message).toContain('Forbidden');
};

export const testNotFoundResponse = (response: any) => {
  expect(response.status).toBe(404);
  expect(response.body.message).toContain('not found');
};

export const testValidationError = (response: any) => {
  expect(response.status).toBe(400);
  expect(response.body.message).toBeDefined();
};

// Example Citizens Service Test Template
export const createCitizensServiceTest = `
describe('CitizensService', () => {
  let service: CitizensService;
  let model: Model<Citizen>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CitizensService,
        {
          provide: getModelToken(Citizen.name),
          useValue: {
            find: jest.fn(),
            findById: jest.fn(),
            create: jest.fn(),
            findByIdAndUpdate: jest.fn(),
            findByIdAndDelete: jest.fn(),
            countDocuments: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<CitizensService>(CitizensService);
    model = module.get(getModelToken(Citizen.name));
  });

  describe('findAll', () => {
    it('should return array of citizens', async () => {
      const mockCitizens = [
        { _id: '1', fullName: 'Citizen 1', nik: '12345' },
        { _id: '2', fullName: 'Citizen 2', nik: '67890' },
      ];

      jest.spyOn(model, 'find').mockResolvedValue(mockCitizens);

      const result = await service.findAll({ page: 1, limit: 10 });

      expect(model.find).toHaveBeenCalled();
      expect(result).toEqual(mockCitizens);
    });
  });

  describe('create', () => {
    it('should create a citizen', async () => {
      const createCitizenDto = {
        fullName: 'Test Citizen',
        nik: '123456789',
        gender: 'M',
        dateOfBirth: new Date(),
        address: 'Test Address',
      };

      jest.spyOn(model, 'create').mockResolvedValue(createCitizenDto as any);

      const result = await service.create(createCitizenDto);

      expect(model.create).toHaveBeenCalledWith(createCitizenDto);
      expect(result).toEqual(createCitizenDto);
    });
  });
});
`;

// Example API Test Template
export const createApiTest = `
describe('Citizens (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /api/citizens', () => {
    it('should return all citizens', () => {
      return request(app.getHttpServer())
        .get('/api/citizens')
        .set('Authorization', \`Bearer \${token}\`)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('data');
          expect(Array.isArray(res.body.data)).toBe(true);
        });
    });
  });

  describe('POST /api/citizens', () => {
    it('should create a citizen', () => {
      return request(app.getHttpServer())
        .post('/api/citizens')
        .set('Authorization', \`Bearer \${token}\`)
        .send({
          fullName: 'Test Citizen',
          nik: '123456789',
          gender: 'M',
          dateOfBirth: '2000-01-01',
          address: 'Test Address',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('_id');
          expect(res.body.fullName).toBe('Test Citizen');
        });
    });
  });
});
`;
