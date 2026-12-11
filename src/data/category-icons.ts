function categoryKey(title: string): string {
  return title.normalize('NFKC')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\p{White_Space}\p{Cf}\p{M}ـ]/gu, '')
    .toLowerCase();
}

const namedIcons = new Map([
  ['قهوه گرم', '☕'], ['قهوه‌ی گرم', '☕'],
  ['قهوه سرد', '🧊'], ['قهوه‌ی سرد', '🧊'],
  ['نوشیدنی گرم', '☕'], ['نوشیدنی سرد', '🍹'],
  ['دمنوش و چای', '🍵'], ['چای و دمنوش', '🍵'],
  ['کیک', '🍰'], ['کیک و دسر', '🍰'],
  ['پاستا و پنینی', '🍝'], ['پنینی و پاستا', '🍝'],
  ['سیب‌زمینی', '🍟'], ['صبحانه', '🍳'],
  ['غذا', '🥪'],
].map(([name, icon]) => [categoryKey(name), icon]));

const foodAndDrinkIcons: [RegExp, string][] = [
  [/پیتزا|pizza/u, '🍕'],
  [/پاستا|ماکارونی|pasta/u, '🍝'],
  [/پنینی|ساندویچ|sandwich|panini/u, '🥪'],
  [/برگر|burger/u, '🍔'],
  [/سیبزمینی|fries/u, '🍟'],
  [/صبحانه|املت|breakfast/u, '🍳'],
  [/سالاد|salad/u, '🥗'],
  [/بستنی|icecream/u, '🍨'],
  [/کیک|دسر|شیرینی|cake|dessert/u, '🍰'],
  [/قهوه|اسپرسو|coffee|espresso/u, '☕'],
  [/چای|دمنوش|tea/u, '🍵'],
  [/نوشیدنیگرم|hotdrink/u, '☕'],
  [/نوشیدنی|آبمیوه|شیک|smoothie|juice/u, '🍹'],
];

export function categoryEmoji(title: string, originalTitle = title): string {
  for (const name of [title, originalTitle]) {
    const key = categoryKey(name);
    const icon = namedIcons.get(key) ?? foodAndDrinkIcons.find(([pattern]) => pattern.test(key))?.[1];
    if (icon) return icon;
  }
  return '🍽️';
}

export function categoryIconImage(title: string): string | undefined {
  return categoryKey(title) === categoryKey('نوشیدنی گرم')
    ? `${import.meta.env.BASE_URL}icons/persian-tea-glass.svg`
    : undefined;
}
