import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { Contact } from './entities/contact.entity';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(Contact)
    private readonly contactRepository: Repository<Contact>,
  ) {}

  create(createContactDto: CreateContactDto) {
    return this.contactRepository.save({
      name: createContactDto.name,
      nick_name: createContactDto.nick_name,
      email: createContactDto.email,
      platforms: createContactDto.platforms,
      created_by: createContactDto.created_by,
      workspace_id: createContactDto.workspace_id,
    });
  }

  findAll() {
    return this.contactRepository.find({ where: { isvalid: true } });
  }

  findOne(id: number) {
    return this.contactRepository.findOneBy({ id: id, isvalid: true });
  }

  update(id: number, updateContactDto: UpdateContactDto) {
    return this.contactRepository.update(id, {
      ...updateContactDto,
      isvalid: true,
    });
  }

  remove(id: number) {
    return this.contactRepository.update(id, { isvalid: false });
  }
}
