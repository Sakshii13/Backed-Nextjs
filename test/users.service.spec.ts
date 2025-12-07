import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from '../src/users/users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../src/users/entities/user.entity';

const mockUser = {
  id: '123',
  name: 'Test',
  email: 'a@b.com',
  password: 'hashed',
  validatePassword: jest.fn().mockResolvedValue(true),
};

const mockRepo = {
  findOne: jest.fn(),
  create: jest.fn().mockReturnValue(mockUser),
  save: jest.fn().mockResolvedValue(mockUser),
  find: jest.fn().mockResolvedValue([mockUser]),
  remove: jest.fn().mockResolvedValue(undefined),
};

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: mockRepo },
      ],
    }).compile();
    service = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  it('should create user', async () => {
    mockRepo.findOne.mockResolvedValue(undefined);
    const created = await service.create({ name: 'Test', email: 'a@b.com', password: 'secret' });
    expect(created).toHaveProperty('email', 'a@b.com');
    expect(mockRepo.save).toHaveBeenCalled();
  });

  it('should find all users', async () => {
    const users = await service.findAll();
    expect(users).toHaveLength(1);
    expect(mockRepo.find).toHaveBeenCalled();
  });
});
