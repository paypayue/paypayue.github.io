import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './styles.module.css';
function LogoImage({logo}) {
  const {withBaseUrl} = useBaseUrlUtils();
  const {colorMode} = useColorMode();
  const src = colorMode === 'dark' ? logo.srcDark ?? logo.src : logo.src;
  return (
    <img
      className={clsx('footer__logo', logo.className)}
      alt={logo.alt}
      src={withBaseUrl(src)}
      width={logo.width}
      height={logo.height}
      style={logo.style}
    />
  );
}
export default function FooterLogo({logo}) {
  return logo.href ? (
    <Link
      href={logo.href}
      className={styles.footerLogoLink}
      target={logo.target}>
      <LogoImage logo={logo} />
    </Link>
  ) : (
    <LogoImage logo={logo} />
  );
}
