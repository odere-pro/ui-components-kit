export const faultsOf = (page) =>
  page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(({ id }) => id);
    const twice = ids.filter((id, index) => ids.indexOf(id) !== index);
    const names = ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for'];
    const missing = names.flatMap((name) =>
      [...document.querySelectorAll(`[${name}]`)]
        .flatMap((element) => element.getAttribute(name).split(/\s+/))
        .filter((id) => id !== '' && document.getElementById(id) === null),
    );
    const { scrollWidth, clientWidth } = document.documentElement;
    return { twice, missing, sideways: scrollWidth > clientWidth };
  });

export const CLEAN = { twice: [], missing: [], sideways: false };
