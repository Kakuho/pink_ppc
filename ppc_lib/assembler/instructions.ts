export type InstructionDForm = {
  form: "dform",
  opcode: number,
  rt: number,
  ra: number,
  d: number
}

export type InstructionXForm = {
  form: "xform",
  opcode: number,
  rt: number,
  ra: number,
  rb: number,
  func: number
}

export type InstructionDsForm = {
  form: "dsform",
  opcode: number,
  rt: number,
  ra: number,
  ds: number,
  func: number
}

export type Instruction = InstructionDForm | InstructionXForm | InstructionDsForm;
