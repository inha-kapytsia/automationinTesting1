import moment from "moment";
import { fa, faker } from "@faker-js/faker";

class Data {
  contactName = faker.person.fullName();

  contactEmail = "test@test.com";

  contactPhone = faker.phone.number({ style: "international" });

  subject = faker.lorem.words(5);

  message = faker.lorem.words(15);
}

export default new Data();
