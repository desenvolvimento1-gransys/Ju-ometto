<template>
  <v-container fluid class="background-container">
    <v-row justify="center">
      <v-col cols="12" md="10">
        <!-- HEADER -->
        <v-card class="policy-header" elevation="2">
          <v-card-title class="header-title">
            <v-icon large color="primary">mdi-swap-horizontal-bold</v-icon>
            <span>Trocas e Devoluções</span>
          </v-card-title>
          <v-card-subtitle class="header-subtitle">
            Entenda como funcionam as trocas, devoluções e reembolsos de forma simples e dentro do Código de Defesa do Consumidor.
          </v-card-subtitle>
        </v-card>

        <v-row class="content-sections" dense>
          <!-- Apresentação / CDC -->
          <v-col cols="12" class="policy-section">
            <v-card outlined class="section-card">
              <v-card-title class="section-title">
                <v-icon color="primary" class="mr-2">mdi-scale-balance</v-icon>
                Política Geral
              </v-card-title>
              <v-card-text>
                <p>
                  Na <strong>Ju Ometto</strong>, queremos que você tenha a melhor experiência possível com suas compras online.
                  Por isso, seguimos rigorosamente o que está previsto no
                  <strong>Código de Defesa do Consumidor (CDC)</strong>.
                </p>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Direito de Arrependimento -->
          <v-col cols="12" class="policy-section">
            <v-card outlined class="section-card">
              <v-card-title class="section-title">
                <v-icon color="primary" class="mr-2">mdi-calendar-clock</v-icon>
                Direito de Arrependimento – 7 Dias Corridos
              </v-card-title>
              <v-card-text>
                <p>
                  De acordo com o Artigo 49 do CDC, você tem até <strong>7 dias corridos</strong> a partir do recebimento do produto
                  para desistir da compra realizada em nossa loja online.
                </p>
                <ul>
                  <li>O produto deve estar sem sinais de uso, com etiquetas afixadas e, de preferência, na embalagem original;</li>
                  <li>
                    A solicitação deve ser feita pelo e-mail:
                    <a
                      href="mailto:calcadosJu Ometto@gmail.com"
                      style="text-decoration: none; color: black;"
                    >
                      calcadosJu Ometto@gmail.com
                    </a>;
                  </li>
                  <li>Você receberá o reembolso total do valor pago, incluindo o frete;</li>
                  <li>O frete de devolução é de responsabilidade da loja, conforme determina a legislação.</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Troca por tamanho / insatisfação -->
          <v-col cols="12" class="policy-section">
            <v-card outlined class="section-card">
              <v-card-title class="section-title">
                <v-icon color="primary" class="mr-2">mdi-swap-horizontal</v-icon>
                Troca por Tamanho, Cor ou Insatisfação
              </v-card-title>
              <v-card-text>
                <p>
                  Fora do prazo de arrependimento, aceitamos trocas por tamanho, cor ou insatisfação em até
                  <strong>7 dias após o recebimento</strong>.
                </p>
                <ul>
                  <li>A peça não pode apresentar sinais de uso, odores ou alterações;</li>
                  <li>A etiqueta deve estar afixada à peça;</li>
                  <li>O produto deve ser enviado com a Nota Fiscal e, se possível, na embalagem original;</li>
                  <li><strong>O frete de envio e reenvio é de responsabilidade do cliente.</strong></li>
                </ul>
                <p>
                  Itens promocionais ou de <strong>SALE</strong> poderão ser trocados apenas em caso de defeito de fabricação.
                </p>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Itens não aceitos -->
          <v-col cols="12" class="policy-section">
            <v-card outlined class="section-card">
              <v-card-title class="section-title">
                <v-icon color="primary" class="mr-2">mdi-close-circle-outline</v-icon>
                Itens que Não Aceitamos para Troca ou Devolução
              </v-card-title>
              <v-card-text>
                <ul>
                  <li>Peças com indícios de uso, sujeira, danos ou sem etiqueta original;</li>
                  <li>Peças ajustadas ou alteradas pelo cliente;</li>
                  <li>Peças promocionais exceto em caso de defeito de fabricação.</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Produtos com defeito -->
          <v-col cols="12" class="policy-section">
            <v-card outlined class="section-card">
              <v-card-title class="section-title">
                <v-icon color="primary" class="mr-2">mdi-alert-circle</v-icon>
                Produtos com Defeito
              </v-card-title>
              <v-card-text>
                <p>
                  Todos os nossos produtos têm garantia de <strong>7 dias para defeitos de fabricação</strong>,
                  conforme o Art. 26 do CDC.
                </p>
                <ul>
                  <li>Envie o produto com a Nota Fiscal e, se possível, na embalagem original;</li>
                  <li>O item será analisado pelo nosso controle de qualidade;</li>
                  <li>
                    Se o defeito for confirmado, você poderá escolher entre:
                    <ul style="margin-left: 1.2em;">
                      <li>Receber um novo produto;</li>
                      <li>Trocar por outro item de mesmo valor;</li>
                      <li>Ser reembolsado integralmente.</li>
                    </ul>
                  </li>
                  <li>
                    Caso o defeito não seja constatado, o produto será devolvido ao cliente,
                    com custos de reenvio por conta do mesmo.
                  </li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Reembolso -->
          <v-col cols="12" class="policy-section">
            <v-card outlined class="section-card">
              <v-card-title class="section-title">
                <v-icon color="primary" class="mr-2">mdi-cash-refund</v-icon>
                Reembolso
              </v-card-title>
              <v-card-text>
                <p>O valor pago será reembolsado conforme a forma de pagamento utilizada:</p>
                <ul>
                  <li>
                    <strong>Cartão de crédito:</strong> estorno solicitado à operadora em até 10 dias úteis,
                    podendo aparecer em até 2 faturas subsequentes (varia de acordo com o banco);
                  </li>
                  <li>
                    <strong>PIX:</strong> reembolso em até 5 dias úteis diretamente na conta utilizada para o pagamento.
                  </li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Recusa no ato da entrega -->
          <v-col cols="12" class="policy-section">
            <v-card outlined class="section-card">
              <v-card-title class="section-title">
                <v-icon color="primary" class="mr-2">mdi-truck-delivery</v-icon>
                Recusa no Ato da Entrega
              </v-card-title>
              <v-card-text>
                <p>Recuse o recebimento da encomenda caso constate:</p>
                <ul>
                  <li>Embalagem aberta ou danificada;</li>
                  <li>Produto avariado ou com indícios de violação;</li>
                  <li>Produto em desacordo com o pedido;</li>
                  <li>Falta de acessórios ou itens.</li>
                </ul>
                <p>
                  <strong>
                    Escreva o motivo da recusa no verso da nota fiscal (DANFE)
                    e entre em contato com a nossa equipe imediatamente.
                  </strong>
                </p>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Contato -->
          <v-col cols="12" class="policy-section">
            <v-card outlined class="section-card">
              <v-card-title class="section-title">
                <v-icon color="primary" class="mr-2">mdi-email-fast-outline</v-icon>
                Atendimento e Contato
              </v-card-title>
              <v-card-text>
                <p>
                  Para qualquer solicitação ou dúvida, entre em contato com nosso Serviço de Atendimento ao Cliente:
                </p>
                <p>
                  📧 <strong>E-mail:</strong>
                  <a
                    href="mailto:mailto:calcadosJu Ometto@gmail.com"
                    style="text-decoration: none; color: black;"
                  >
                    mailto:calcadosJu Ometto@gmail.com
                  </a>
                </p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {};
</script>

<style>
.background-container {
  background-color: #f0f4f8;
  padding: 2em 0;
}

.policy-header {
  background-color: #e0f7fa;
  text-align: center;
  padding: 1.5em;
  border-radius: 8px;
  margin-bottom: 2em;
}

.header-title {
  font-size: 1.8em;
  font-weight: 600;
  color: #00796b;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
}

.header-subtitle {
  font-size: 1.1em;
  color: #004d40;
}

.content-sections {
  gap: 1.5em;
}

.section-card {
  padding: 1.5em;
  border-radius: 8px;
}

.section-title {
  font-size: 1.5em;
  font-weight: 500;
  color: #00796b;
  display: flex;
  align-items: center;
}

ul {
  margin: 1em 0;
  padding-left: 1.5em;
}

ul li {
  margin-bottom: 0.5em;
}

@media (max-width: 768px) {
  .header-title {
    font-size: 1.5em;
  }

  .section-title {
    font-size: 1.3em;
  }

  .policy-header,
  .section-card {
    padding: 1em;
  }
}
</style>
