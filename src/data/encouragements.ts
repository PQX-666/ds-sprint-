/** 激励语料库，按触发场景分类 */

export const masteredCheers = [
  '又拿下一个知识点，稳！',
  '一个个击破，期末不用慌。',
  '这个考点，你已经比别人领先一步了。',
  '厉害，今天的你比昨天更强。',
  '积少成多，每一题都在为你加分。',
];

export const fuzzyCheers = [
  '模糊不可怕，复习一次就清晰了。',
  '发现盲区就是进步的开始。',
  '下次见到它，一定能认出来。',
];

export const wrongCheers = [
  '错题才是提分的关键，赚到了！',
  '现在错，考试就对了。',
  '把这道收进错题本，考前一网打尽。',
  '每题都是隐藏的加分点。',
];

export const streakCheers = [
  '每天一小时，高分稳稳的。',
  '这么能坚持，你干什么都能成。',
  '数据结构没那么难，对吧？',
  '你的努力，成绩单会回报的。',
  '加油！辰轩跟你一起冲。',
  '累了就歇会儿，但你已经很棒了。',
  '保持这个节奏，考前全刷完。',
  '每一张卡片都在加固你的记忆。',
];

export function pick(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}
