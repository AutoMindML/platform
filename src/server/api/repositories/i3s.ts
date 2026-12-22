import {
  DBInputProps,
  UpdateClassInputProps,
  UpdateObjectInputProps,
} from "../models/i3s";

import { PrismaClient } from "@prisma/client";

/** Updates the name and the description of an I3S class that the user owns. */
const updateClass = async (
  p: PrismaClient,
  input: UpdateClassInputProps,
  userId: string,
) => {
  await p.class.update({
    where: {
      CID: input.cid,
      OwnerMID: Number(userId),
    },
    data: {
      EName: input.name,
      CDes: input.des,
    },
  });
};

/** Updates the name and the description of an I3S object that the user owns. */
const updateObject = async (
  { p, input, userId }: DBInputProps<UpdateObjectInputProps>,
) => {
  await p.object.update({
    where: {
      OID: input.oid,
      OwnerMID: Number(userId),
    },
    data: {
      CName: input.name,
      CDes: input.des,
    },
  });
};

export { updateClass, updateObject };
