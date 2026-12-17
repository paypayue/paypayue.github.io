import React from 'react';
import clsx from 'clsx';
export default function FooterLayout({style, links, logo, legal, copyright}) {
  return (
    <footer
      className={clsx('footer', {
        'footer--dark': style === 'dark',
      })}>
        <div className="container">
          <div className="footer__top">
            {logo && <div className="footer__top-logo">{logo}</div>}
            {legal}
          </div>
          <div className="row footer__bottom-row">
            <div className='col col--10 reset-pd'>
              {copyright && <div className="footer__bottom">{copyright}</div>}
            </div>
            <div className='col col--2 reset-pd'>
              {links}
            </div>
          </div>
        </div>
    </footer>
  );
}
