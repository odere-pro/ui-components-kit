import { fileURLToPath } from 'node:url';
import { checkAdvice } from '@odere-pro/ui-components-kit-test-kit/advice/check.ts';
import { makeFacts } from '../facts/build.ts';

checkAdvice(fileURLToPath(new URL('..', import.meta.url)), makeFacts('').files);
