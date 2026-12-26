import InlineDiff from '../../components/InlineDiff/InlineDiff.tsx';
import ReviewPanel from '../../components/ReviewPanel/ReviewPanel.tsx';
import type { Task } from './tasks.ts';

type Props = { task: Task };

const texts = {
  accept: 'Accept',
  reject: 'Reject',
  acceptAll: 'Accept all',
  undo: 'Undo',
  accepted: 'Accepted',
  rejected: 'Rejected',
  allAccepted: 'All parts of this file accepted',
  undone: 'Undone',
  removed: 'Removed',
  added: 'Added',
};
const countOf = (parts: number) =>
  `{reviewed} of {total} ${parts === 1 ? 'part' : 'parts'} reviewed`;

export default function TaskReview({ task: { files, phases } }: Props) {
  return (
    <ReviewPanel
      task={
        files.length === 1 ? 'The change in 1 file' : `The change in ${String(files.length)} files`
      }
      files={files.map(({ file, added, removed }) => ({ file, added, removed }))}
      closed={phases[0] === 'done'}
      commitLabel="Commit"
      closedLabel="Committed"
      addedText="Added"
      removedText="Removed"
      changes={files.map(
        ({ file, hunks }, index) =>
          hunks.length > 0 && (
            <div key={file} data-file={file} hidden={index > 0}>
              <InlineDiff
                file={file}
                hunks={hunks}
                texts={{ ...texts, count: countOf(hunks.length) }}
              />
            </div>
          ),
      )}
    />
  );
}
