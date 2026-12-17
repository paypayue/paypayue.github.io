import React from 'react';
import Translate from '@docusaurus/Translate';

export default function FooterLegal() {
  return (
    <p className="footer__legal">
      <strong>PayPay, PAYPAYUE</strong>
      <br />
      <Translate id="copyright.legalName">Instituição de Pagamento, Unipessoal, Lda</Translate>
      <br />
      <Translate id="copyright.legalRegistration">Registada no Banco de Portugal sob o n.º 8710</Translate>
    </p>
  );
}
