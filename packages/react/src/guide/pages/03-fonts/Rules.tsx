import './fonts.css';
import Card from '../../../components/Card/Card.tsx';
import KitRule from '../../kit/KitRule.tsx';
import KitValue from '../../kit/KitValue.tsx';

export default function Rules() {
  return (
    <>
      <p>
        The library has 2 fonts. Geist is for all text. Fragment Mono is for code only. Import{' '}
        <code>@odere-pro/ui-components-kit-css/theme.css</code> 1 time and both are there. The file{' '}
        <code>tokens.css</code> alone has no fonts.
      </p>
      <KitRule
        title="The code font is for code only"
        text="The code font tells the reader: type this exactly. In a label or a number it makes a promise that is not true."
        use="The name of the file has the code font. The rest is normal text."
        avoid="The whole sentence has the code font. What must the user type?"
        useExample={
          <p className="fonts-line">
            The agent changed <code>move.ts</code> 2 minutes ago.
          </p>
        }
        avoidExample={
          <p className="fonts-line" data-mono="">
            The agent changed move.ts 2 minutes ago.
          </p>
        }
      />
      <KitRule
        title="Make a heading with size, not with capitals"
        text="Capitals are hard to read in more than 2 or 3 words. Only a label has them, because it is short."
        use="A label in capitals, then the title as you say it."
        avoid="The title in capitals too. It is the loudest text and the slowest to read."
        useExample={
          <Card
            label="Run 41"
            title="Count only the open orders"
            text="The agent changed 2 files."
            level={4}
          />
        }
        avoidExample={
          <div className="fonts-shout">
            <Card
              label="Run 41"
              title="Count only the open orders"
              text="The agent changed 2 files."
              level={4}
            />
          </div>
        }
      />
      <KitRule
        title="Do not make a size of your own"
        text="Each size is clearly larger than the size before it. A size between 2 steps looks like a mistake, because the eye cannot tell which text is more important."
        use="The title and the text have 2 sizes that you can tell apart."
        avoid="3 sizes that are almost the same. The eye finds no start."
        useExample={
          <div className="fonts-steps">
            <p data-role="h3">Watch the run</p>
            <p>The log shows each step.</p>
            <p>Read it when the agent stops.</p>
          </div>
        }
        avoidExample={
          <div className="fonts-steps" data-close="">
            <p>Watch the run</p>
            <p>The log shows each step.</p>
            <p>Read it when the agent stops.</p>
          </div>
        }
      />
      <div className="fonts-group">
        <h3>Which title does my page get?</h3>
        <p>
          A screen where people work gets the PageTitle: <KitValue size="type.display.size" /> and
          thin, over the mesh. A page where people read gets the H1:{' '}
          <KitValue size="type.h1.size" />, with no mesh. Never put both on 1 page.
        </p>
      </div>
    </>
  );
}
