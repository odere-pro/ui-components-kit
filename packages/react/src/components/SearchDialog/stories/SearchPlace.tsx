import type { FrameProps, SearchDialogProps } from '@odere-pro/ui-components-kit-core';
import Button from '../../Button/Button.tsx';
import Field from '../../Field/Field.tsx';
import Frame from '../../Frame/Frame.tsx';
import SearchDialog from '../SearchDialog.tsx';

type Props = SearchDialogProps & { frame: FrameProps };

const opener = { 'data-ui-search-open': 'search-place', 'aria-haspopup': 'dialog' } as const;

export default function SearchPlace({ frame, ...props }: Props) {
  return (
    <Frame {...frame} left={props.omitButton ? <Button label="Search" {...opener} /> : <></>}>
      {props.omitButton && <Button label="Search the shop" {...opener} />}
      <SearchDialog id="search-place" {...props} />
      <Field label="Name of the store" name="store" />
    </Frame>
  );
}
