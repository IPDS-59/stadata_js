/** Project rules that agents and people forget. See "Definition of done" in CLAUDE.md. */
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { createStadataClient } from '../../client';

const root = join(__dirname, '../../..');
const read = (file: string): string => readFileSync(join(root, file), 'utf8');
const files = (dir: string, suffix: string): string[] =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) {
      return entry.name === 'node_modules' ? [] : files(path, suffix);
    }
    return path.endsWith(suffix) ? [path] : [];
  });

const client = createStadataClient({ apiKey: 'k' });
const methods = Object.entries(client)
  .filter(([name]) => name.startsWith('use'))
  .flatMap(([, hook]) => Object.keys((hook as () => object)()));

// Untested before this rule existed. Only remove names from this list.
const UNTESTED: string[] = [
  'fetchDomainList',
  'fetchPublicationList',
  'fetchPublicationDetail',
  'fetchPressReleaseList',
  'fetchPressReleaseDetail',
  'fetchStaticTableList',
  'fetchStaticTableDetail',
  'fetchDynamicTableList',
  'fetchInfographicList',
  'fetchInfographicDetail',
  'fetchNewsList',
  'fetchNewsDetail',
  'fetchNewsCategoryList',
  'fetchVariableList',
  'fetchVerticalVariableList',
  'fetchDerivedVariableList',
  'fetchSubjectList',
  'fetchSubjectCategoryList',
  'fetchUnitList',
  'fetchPeriodList',
  'fetchDerivedPeriodList',
  'fetchStrategicIndicatorList',
  'fetchStatisticClassificationList',
  'fetchStatisticClassificationDetail',
  'fetchCensusList',
  'fetchTradeData',
];

describe('harness', () => {
  it('keeps code out of index.ts, which coverage ignores', () => {
    const withCode = files('src', '/index.ts').filter(
      (file) =>
        file !== 'src/index.ts' &&
        /^(export )?(async )?(function|class|const|let)\b/m.test(read(file))
    );

    expect(withCode).toEqual([]);
  });

  it('has a test for every composable method', () => {
    const tests = files('src', '.test.ts')
      .filter((file) => !file.endsWith('harness.test.ts'))
      .map(read)
      .join('\n');

    const tested = (m: string): boolean => tests.includes(`${m}(`);

    expect(methods.filter((m) => !tested(m) && !UNTESTED.includes(m))).toEqual([]);
    // A name leaves the list as soon as it has a test.
    expect(UNTESTED.filter((m) => tested(m) || !methods.includes(m))).toEqual([]);
  });

  it.each(['docs/api', 'docs/en/api'])('documents every composable method in %s', (dir) => {
    const docs = files(dir, '.md').map(read).join('\n');

    expect(methods.filter((m) => !docs.includes(m))).toEqual([]);
  });

  it('only documents methods that exist', () => {
    const docs = [...files('docs', '.md'), 'README.md'].map(read).join('\n');
    const named = new Set(docs.match(/\bfetch[A-Z]\w*(List|Detail|Data)\b/g));
    // Removed methods stay named in the migration notes.
    const removed = /^fetch((Subject|Unit|Variable|StrategicIndicator)Detail|New(List|Detail))$/;

    expect([...named].filter((m) => !methods.includes(m) && !removed.test(m))).toEqual([]);
  });
});
