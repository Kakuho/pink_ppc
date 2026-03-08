const InstructionType = {
  Dform: "dform",
  Xform: "xform",
} as const;

type InstructionType = (typeof InstructionType)[keyof typeof InstructionType];

type DForm = {
  rt: number,
  ra: number,
  d: number
}

type XForm = {
  rt: number,
  ra: number,
  rb: number,
  func: number
}

type InstructionDForm = {
  form: "dform",
  opcode: number,
  rt: number,
  ra: number,
  d: number
}

type InstructionXForm = {
  form: "xform",
  opcode: number,
  rt: number,
  ra: number,
  rb: number,
  func: number
}

type InstructionDsForm = {
  form: "dsform",
  opcode: number,
  rt: number,
  ra: number,
  ds: number,
  func: number
}

type Instruction = InstructionDForm | InstructionXForm | InstructionDsForm;

type MachineCodeBuffer = {
  opcode: number,
  itype: InstructionType,
  contents: DForm | XForm
}

type Assembler = {
  Run: () => void;
  Lbz: (rt: number, rd: number, d: number) => Instruction;
}

// but what if you want to incrementally implement the interface?
// do you just throw exceptions at every other function (so its implemented, but doesnt perfrom the correct function)?

export function CreateAssembler(): Assembler{
  return{
    Run: Run,
    Lbz: Lbz
  };
}

function Run(){
  let buffer = Lbz(0, 0, 0);
  const mw = GenMachineCode(buffer);
  console.assert(mw === 0x88_00_00_00);
  console.log(mw.toString(16));
}

function GenMachineCode(instruction: Instruction): number{
 if(instruction.form == "dform"){
   console.log("DForm instruction");
   let machine_word: number = instruction.opcode;
   machine_word <<= 5;
   machine_word |= instruction.rt;
   machine_word <<= 5;
   machine_word |= instruction.ra;
   machine_word <<= 16;
   machine_word |= instruction.d;
   return machine_word >>> 0; // required because << operator in js implicitly converts to signed
 }
 else if(instruction.form == "xform"){
   console.log("XForm instruction");
 }
}

// Fixed Point Load Instructions

function Lbz(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 34,
    rt: rt,
    ra: ra,
    d: d
  };
}

function Lbzu(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 35,
    rt: rt,
    ra: ra,
    d: d
  };
}

function Lbzx(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 87
  };
}

function Lbzux(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 119
  };
}

function Lhz(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 40,
    rt: rt,
    ra: ra,
    d: d,
  };
}

function Lhzx(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 40,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 279
  };
}

function Lhzu(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 41,
    rt: rt,
    ra: ra,
    d: d,
  };
}

function Lhzux(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 311,
  };
}

function Lha(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 42,
    rt: rt,
    ra: ra,
    d: d,
  };
}

function Lhax(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 343
  };
}

function Lhau(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 43,
    rt: rt,
    ra: ra,
    d: d,
  };
}

function Lhaux(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 375
  };
}

function Lwz(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 32,
    rt: rt,
    ra: ra,
    d: d
  };
}

function Lwzx(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 23
  };
}

function Lwzu(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 33,
    rt: rt,
    ra: ra,
    d: d
  };
}

function Lwzux(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 55
  };
}

function Lwa(rt, ra, ds): Instruction{
  return {
    form: "dsform",
    opcode: 58,
    rt: rt,
    ra: ra,
    ds: ds,
    func: 2
  };
}

function lwax(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 341
  };
}

function lwaux(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 373
  };
}

function ld(rt, ra, ds): Instruction{
  return {
    form: "dsform",
    opcode: 58,
    rt: rt,
    ra: ra,
    ds: ds,
    func: 0
  };
}

function ldx(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 21
  };
}

function ldu(rt, ra, ds): Instruction{
  return {
    form: "dsform",
    opcode: 58,
    rt: rt,
    ra: ra,
    ds: ds,
    func: 1
  };
}

function ldux(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 53
  };
}
