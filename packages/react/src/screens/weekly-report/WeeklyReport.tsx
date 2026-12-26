'use client';

import '../../compositions/shared/example.css';
import './weekly-report.css';
import { checkmark16, document16, link16 } from '@odere-pro/ui-components-kit-icons';
import AppNav from '../../components/AppNav/AppNav.tsx';
import Button from '../../components/Button/Button.tsx';
import Callout from '../../components/Callout/Callout.tsx';
import CopyButton from '../../components/CopyButton/CopyButton.tsx';
import DocLayout from '../../components/DocLayout/DocLayout.tsx';
import Kicker from '../../components/Kicker/Kicker.tsx';
import Popover from '../../components/Popover/Popover.tsx';
import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import Toast from '../../components/Toast/Toast.tsx';
import Toc from '../../components/Toc/Toc.tsx';
import Icon from '../../Icon.tsx';
import { useRoot, useShown } from '../../use-root.ts';
import { pagesFor } from '../shared/app.ts';
import { sections } from './data.ts';
import ReportContent from './ReportContent.tsx';
import { weeklyReport } from './weekly-report.ts';

type Props = { state?: 'approved' | 'draft' };

const approved = 'Approved by the head of stores, 2026-12-18';
const bind = weeklyReport(() => window.print());

function Report({ state }: Required<Props>) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, bind);
  return (
    <div ref={ref} data-example="weekly-report" className="weekly-report">
      <DocLayout
        title="Weekly report"
        kicker="Week 51, 2026"
        leftLabel="Navigation"
        rightLabel="Outline"
        skipLabel="Skip to the report"
        left={
          <AppNav
            label="Pages"
            appName="Store orders"
            menuLabel="List of pages"
            items={pagesFor('weekly-report')}
          />
        }
        right={
          <div className="weekly-report-outline">
            <Kicker text="On this page" />
            <Toc part="1" label="On this page" items={[...sections]} />
          </div>
        }
      >
        <div className="weekly-report-head">
          <ProvenanceBadge label="Written by" agent="agent-2" />
          <p className="example-small" data-approval={approved}>
            {state === 'approved' ? approved : 'Not approved'}
          </p>
          <div className="example-actions">
            <Button label="Print" value="print">
              <Icon svg={document16} />
            </Button>
            <Popover label="Share" icon={<Icon svg={link16} />}>
              <CopyButton
                label="Copy the link"
                done="Copied"
                error="Select the link"
                errorLabel="Error"
              >
                <pre>
                  <code>https://example.com/reports/2026-51</code>
                </pre>
              </CopyButton>
            </Popover>
          </div>
        </div>
        {state === 'draft' && (
          <Callout className="weekly-report-draft" label="This report waits for you" data-draft>
            <p>Read it, then approve it. The stores get it after that.</p>
            <div className="example-actions">
              <Button label="Approve the report" value="approve" seal>
                <Icon svg={checkmark16} />
              </Button>
            </div>
          </Callout>
        )}
        <ReportContent />
      </DocLayout>
      <Toast closeLabel="Close" />
    </div>
  );
}

export default function WeeklyReport({ state = 'approved' }: Props) {
  return <Report key={state} state={state} />;
}
