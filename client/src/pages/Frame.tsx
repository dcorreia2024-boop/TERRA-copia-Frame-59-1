import { Button } from "@/components/ui/button";

// Navigation links data
const navLinks = [
  "Início",
  "A Log Prime",
  "Serviços",
  "Onde Estamos",
  "Fale Conosco",
  "Trabalhe Conosco",
];

// Footer quick links data
const footerQuickLinks = [
  "Início",
  "A Log Prime",
  "Serviços",
  "Onde Estamos",
  "Fale Conosco",
];

// Feature badges data for "Quem Somos" section
const featureBadges = [
  {
    img: "/figmaAssets/overlay-3.png",
    title: "15 anos de mercado",
    desc: "Expertise consolidada da Terra Brasil agora é Log Prime",
    top: "top-[770px]",
  },
  {
    img: "/figmaAssets/overlay-2.png",
    title: "4 Filiais Próprias",
    desc: "Abrangência real em todo o estado de Pernambuco",
    top: "top-[815px]",
  },
  {
    img: "/figmaAssets/overlay-1.png",
    title: "Padrão Arezzo",
    desc: "Operações complexas para grandes marcas nacionais",
    top: "top-[860px]",
  },
  {
    img: "/figmaAssets/overlay.png",
    title: "Custo Variável",
    desc: "Soluções inteligentes para parceiros de outros estados",
    top: "top-[905px]",
  },
];

export const Frame = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-w-[1324px] min-h-[3164px] relative">
      {/* Dark navy background block for "Autoridade e Confiança" section */}
      <div className="absolute top-[1529px] left-[-22px] w-[1345px] h-[506px] bg-[#001e42]" />

      {/* Light blue background block for "Nossos Serviços" section */}
      <div className="absolute top-[1074px] left-[calc(50.00%_-_684px)] w-[1345px] h-[455px] bg-[#ebf4ff]" />

      {/* "Nossos Serviços" section heading */}
      <div className="absolute top-[1140px] left-[449px] w-[424px] h-[62px] justify-center [font-family:'Aldrich',Helvetica] text-3xl text-center leading-[32.0px] flex items-center font-normal text-[#001e42] tracking-[0]">
        Soluções Logísticas Sob Medida para o seu Negócio
      </div>

      {/* "Nossos Serviços" section subheading */}
      <div className="absolute top-[1210px] left-[450px] w-[421px] h-8 flex items-center justify-center [font-family:'Work_Sans',Helvetica] font-normal text-[#666666] text-[13px] text-center tracking-[0] leading-[16.4px]">
        Oferecemos soluções completas e personalizadas para atender às demandas
        especificas de cada cliente
      </div>

      {/* "Nossos Serviços" label */}
      <div className="absolute top-[1121px] left-[616px] h-2.5 flex items-center [font-family:'Work_Sans',Helvetica] font-normal text-[#001e42] text-[11.3px] tracking-[0] leading-[10.3px] whitespace-nowrap">
        Nossos Serviços
      </div>

      {/* "Autoridade e Confiança" label */}
      <div className="absolute top-[1605px] left-[232px] h-2.5 flex items-center [font-family:'Work_Sans',Helvetica] font-normal text-white text-[11.3px] tracking-[0] leading-[10.3px] whitespace-nowrap">
        Autoridade e Confiança
      </div>

      {/* "Quem Somos" label */}
      <div className="absolute top-[609px] left-[741px] h-2.5 flex items-center [font-family:'Work_Sans',Helvetica] font-normal text-[#001e42] text-[11.3px] tracking-[0] leading-[10.3px] whitespace-nowrap">
        Quem Somos
      </div>

      {/* "Onde Atuamos" label */}
      <div className="absolute top-[2092px] left-[calc(50.00%_-_41px)] h-2.5 font-normal text-[#001e42] text-[11.3px] leading-[10.3px] flex items-center [font-family:'Work_Sans',Helvetica] tracking-[0] whitespace-nowrap">
        Onde Atuamos
      </div>

      {/* Service card 1 - Coleta e Distribuição */}
      <img
        className="absolute top-[1261px] left-[232px] w-[204px] h-[147px]"
        alt="Group"
        src="/figmaAssets/group-85.png"
      />

      {/* Service card 2 - Armazenagem e Gestão de Estoque */}
      <div className="absolute top-[1261px] left-[450px] w-52 h-[147px]">
        <div className="absolute top-0 left-0 w-[204px] h-[147px] bg-white rounded-[11px] border-t-2 [border-top-style:solid] border-[#001e42]" />
        <div className="absolute top-0 left-3 w-10 h-10 bg-[#001e42] rounded-[0px_0px_6px_6px]" />
        <div className="absolute top-[51px] left-3 w-[165px] h-[38px] flex items-center [font-family:'Work_Sans',Helvetica] font-semibold text-[#001e42] text-[15.9px] tracking-[0] leading-[normal]">
          Armazenagem e Gestão de Estoque
        </div>
        <div className="absolute top-[98px] left-3 w-[179px] h-9 flex items-center [font-family:'Work_Sans',Helvetica] font-normal text-black text-[10px] tracking-[0] leading-[normal]">
          Estrutura completa em Jaboatão e filiais, garantindo segurança e
          integridade para seus produtos.
        </div>
        <img
          className="absolute top-2 left-5 w-6 h-6"
          alt="Vaadin storage"
          src="/figmaAssets/vaadin-storage.svg"
        />
      </div>

      {/* Service card 3 - Entregas Agendadas */}
      <img
        className="absolute top-[1261px] left-[669px] w-[204px] h-[147px]"
        alt="Group"
        src="/figmaAssets/group-87.png"
      />

      {/* Service card 4 - Redespacho Estratégico */}
      <img
        className="absolute top-[1261px] left-[888px] w-[204px] h-[147px]"
        alt="Group"
        src="/figmaAssets/group-88.png"
      />

      {/* CTA section background rectangle */}
      <img
        className="absolute top-[2574px] left-[230px] w-[859px] h-[259px]"
        alt="Rectangle"
        src="/figmaAssets/rectangle-105.svg"
      />

      {/* Footer background rectangle */}
      <img
        className="absolute left-[calc(50.00%_-_661px)] bottom-px w-[1323px] h-[285px]"
        alt="Rectangle"
        src="/figmaAssets/rectangle-106.svg"
      />

      {/* Footer content */}
      <footer className="absolute top-[2917px] left-[230px] w-[859px] h-[210px] flex flex-col gap-[28.8px]">
        {/* Footer top row */}
        <div className="flex flex-1 max-h-[133.92px] relative w-[859.49px] items-start justify-center gap-[20.34px]">
          {/* Footer logo + description + social */}
          <div className="flex flex-col w-[419.57px] items-start gap-[10.17px] relative self-stretch">
            <div className="flex items-center gap-[5.09px] relative self-stretch w-full flex-[0_0_auto]">
              <img
                className="relative w-[85.28px] h-[32.49px] mt-[-0.41px] ml-[-0.41px]"
                alt="Group"
                src="/figmaAssets/group-67.png"
              />
            </div>

            <div className="flex flex-col max-w-[284.8px] w-[284.8px] items-start relative flex-[0_0_auto]">
              <div className="relative w-fit mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff99] text-[8.9px] tracking-[0] leading-[12.7px]">
                Conectando marcas, produtos e pessoas por meio de logística
                <br />
                confiável, acolhedora e eficiência operacional que promove
                <br />
                bem-estar e evolução conjunta.
              </div>
            </div>

            <img
              className="relative self-stretch w-full flex-[0_0_auto]"
              alt="Container"
              src="/figmaAssets/container.svg"
            />
          </div>

          {/* Footer quick links */}
          <div className="flex flex-col w-[199.62px] items-start gap-[10.17px] relative self-stretch">
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex items-center self-stretch mt-[-0.64px] [font-family:'Aldrich',Helvetica] font-normal text-white text-[11.4px] tracking-[-0.29px] leading-[17.8px]">
                Links Rápidos
              </div>
            </div>

            <div className="flex flex-col items-start gap-[5.09px] relative self-stretch w-full flex-[0_0_auto]">
              {footerQuickLinks.map((link) => (
                <div
                  key={link}
                  className="flex flex-col items-start pt-[1.78px] pb-[0.76px] px-0 relative self-stretch w-full flex-[0_0_auto]"
                >
                  <div className="flex items-start relative self-stretch w-full flex-[0_0_auto]">
                    <div className="relative flex items-center flex-1 mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff99] text-[8.9px] tracking-[0] leading-[12.7px]">
                      {link}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer contact info */}
          <div className="flex flex-col w-[199.62px] items-start gap-[10.17px] relative self-stretch">
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex items-center self-stretch mt-[-0.64px] [font-family:'Aldrich',Helvetica] font-normal text-white text-[11.4px] tracking-[-0.29px] leading-[17.8px]">
                Contato
              </div>
            </div>

            <div className="flex flex-col items-start gap-[7.63px] relative self-stretch w-full flex-[0_0_auto]">
              {/* Address */}
              <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative flex items-center self-stretch mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-medium text-white text-[8.9px] tracking-[0] leading-[12.7px]">
                    Endereço
                  </div>
                </div>
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative flex items-center self-stretch mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff99] text-[8.9px] tracking-[0] leading-[12.7px]">
                    Rodovia BR 101 Sul, 86,76
                  </div>
                </div>
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative flex items-center self-stretch mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff99] text-[8.9px] tracking-[0] leading-[12.7px]">
                    Prazeres – Jaboatão dos Guararapes/PE
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative flex items-center self-stretch mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-medium text-white text-[8.9px] tracking-[0] leading-[12.7px]">
                    E-mail
                  </div>
                </div>
                <div className="inline-flex items-start relative flex-[0_0_auto] mt-[-0.25px]">
                  <div className="relative flex items-center w-fit mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff99] text-[8.9px] tracking-[0] leading-[12.7px] whitespace-nowrap">
                    contato@logprime.com.br
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative flex items-center self-stretch mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-medium text-white text-[8.9px] tracking-[0] leading-[12.7px]">
                    Telefone
                  </div>
                </div>
                <div className="inline-flex items-start relative flex-[0_0_auto] mt-[-0.25px]">
                  <div className="relative flex items-center w-fit mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff99] text-[8.9px] tracking-[0] leading-[12.7px] whitespace-nowrap">
                    (81) 9999-9999
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer bottom row - copyright + back to top */}
        <div className="flex flex-1 max-h-[46.85px] relative w-[859.49px] items-center justify-between pr-0 pl-0 pt-[20.34px] pb-0 border-t-[0.51px] [border-top-style:solid] border-[#ffffff1a]">
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex items-center w-fit mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff80] text-[8.9px] tracking-[0] leading-[12.7px] whitespace-nowrap">
                © 2026 Log Prime Transportes e Logística LTDA
              </div>
            </div>
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex items-center w-fit mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff80] text-[8.9px] tracking-[0] leading-[12.7px] whitespace-nowrap">
                CNPJ: 30.832.222/0001-31
              </div>
            </div>
          </div>

          <div className="gap-[5.09px] inline-flex items-center relative flex-[0_0_auto]">
            <div className="relative flex items-center justify-center w-fit mt-[-0.64px] [font-family:'Work_Sans',Helvetica] font-normal text-[#ffffff99] text-[8.9px] text-center tracking-[0] leading-[12.7px] whitespace-nowrap">
              Voltar ao topo
            </div>
            <img
              className="relative w-[10.17px] h-[10.17px]"
              alt="Svg"
              src="/figmaAssets/svg.svg"
            />
          </div>
        </div>
      </footer>

      {/* Top gray bar (behind header) */}
      <div className="absolute top-0.5 left-[18px] w-[1288px] h-[49px] bg-[#c4c0c0]" />

      {/* "Autoridade e Confiança" section title */}
      <div className="absolute top-[1627px] left-[232px] w-72 h-[93px] flex items-center [font-family:'Aldrich',Helvetica] font-normal text-[#ff6100] text-3xl tracking-[0] leading-[32.0px]">
        A Confiança de quem Conecta Marcas e Pessoas
      </div>

      {/* "Quem Somos" section title */}
      <div className="absolute top-[628px] left-[741px] w-[348px] h-[78px] [font-family:'Aldrich',Helvetica] font-normal text-[#001e42] text-[27px] tracking-[0] leading-[normal]">
        15 anos de Estrada: A<br />
        Expertise da Terra Brasil
        <br />
        agora é Log Prime
      </div>

      {/* "Onde Atuamos" section title */}
      <div className="absolute top-[2110px] left-[calc(50.00%_-_144px)] w-72 h-[62px] flex items-center justify-center [font-family:'Aldrich',Helvetica] font-normal text-[#001e42] text-3xl text-center tracking-[0] leading-[32.0px]">
        De Ponta a Ponta em Pernambuco
      </div>

      {/* Truck image for "Autoridade e Confiança" section */}
      <img
        className="absolute top-[1585px] left-[662px] w-[427px] h-[396px]"
        alt="Group"
        src="/figmaAssets/group-108.png"
      />

      {/* Image for "Quem Somos" section */}
      <img
        className="absolute top-[583px] left-[230px] w-[467px] h-[439px]"
        alt="Group"
        src="/figmaAssets/group-107.png"
      />

      {/* "Autoridade e Confiança" section body text */}
      <div className="absolute top-[1736px] left-[232px] w-[304px] h-[132px] [font-family:'Work_Sans',Helvetica] font-normal text-transparent text-[11px] tracking-[0] leading-[11px]">
        <span className="text-white leading-[0.1px]">
          Atendemos grandes nomes como Arezzo, Jamef e DHL, provando que nossa
          operação está preparada para o mais alto nível de exigência e
          pontualidade.
        </span>

        <span className="text-white text-[11.9px]">{"  "}</span>

        <span className="font-semibold italic text-white text-base">
          &#34;Mais de 3 anos de parceria com a Arezzo, garantindo entregas
          semanais precisas para coleções de moda em todo o interior de PE.&#34;
        </span>
      </div>

      {/* "Quem Somos" section description */}
      <div className="absolute top-[717px] left-[741px] w-[339px] h-[42px] flex items-center [font-family:'Work_Sans',Helvetica] font-normal text-[#666666] text-xs tracking-[0] leading-[normal]">
        Evoluímos para conectar sua marca a cada canto de Pernambuco com mais
        tecnologia, transparência e a segurança de quem conhece o chão que pisa.
      </div>

      {/* Partner logos (Arezzo, DHL, Jamef) */}
      <img
        className="absolute top-[1892px] left-[232px] w-[360px] h-[22px]"
        alt="Group"
        src="/figmaAssets/group-93.png"
      />

      {/* CTA button - "Autoridade e Confiança" section */}
      <Button
        className="absolute top-[1939px] left-[232px] w-[181px] h-9 bg-[#ff6100] hover:bg-[#e55700] rounded-[9px] p-0 border-0"
        style={{ fontFamily: "'Work_Sans', Helvetica" }}
      ></Button>

      {/* CTA button - "Onde Atuamos" section */}
      <Button
        className="absolute top-[2490px] left-[calc(50.00%_-_90px)] w-[181px] h-9 bg-[#ff6100] hover:bg-[#e55700] rounded-[9px] p-0 border-0"
        style={{ fontFamily: "'Work_Sans', Helvetica" }}
      ></Button>

      {/* CTA button - "Nossos Serviços" section */}
      <Button
        className="absolute top-[1442px] left-[calc(50.00%_-_90px)] w-[181px] h-9 bg-[#ff6100] hover:bg-[#e55700] rounded-[9px] p-0 border-0"
        style={{ fontFamily: "'Work_Sans', Helvetica" }}
      ></Button>

      {/* CTA button - "Quem Somos" section */}
      <Button
        className="absolute top-[966px] left-[calc(50.00%_+_79px)] w-[199px] h-[38px] bg-[#ff6100] hover:bg-[#e55700] rounded-[9px] p-0 border-0"
        style={{ fontFamily: "'Work_Sans', Helvetica" }}
      ></Button>

      {/* Map image for "Onde Atuamos" section */}
      <img
        className="absolute top-[2246px] left-[calc(50.00%_-_364px)] w-[729px] h-[235px]"
        alt="Group"
        src="/figmaAssets/group-94.png"
      />

      {/* "Onde Atuamos" section description */}
      <div className="absolute top-[2181px] left-[calc(50.00%_-_188px)] w-[375px] h-12 flex items-center justify-center [font-family:'Work_Sans',Helvetica] font-normal text-[#666666] text-sm text-center tracking-[0] leading-[normal]">
        Nossa malha logística permite que sua marca chegue onde os outros não
        chegam, com a segurança de uma frota monitorada e equipe dedicada.
      </div>

      {/* "Entre em Contato" label */}
      <div className="absolute top-[2620px] left-[calc(50.00%_-_50px)] h-2.5 flex items-center [font-family:'Work_Sans',Helvetica] font-normal text-white text-[11.3px] tracking-[0] leading-[10.3px] whitespace-nowrap">
        Entre em Contato
      </div>

      {/* CTA section title */}
      <div className="absolute top-[2642px] left-[calc(50.00%_-_236px)] w-[473px] h-[62px] flex items-center justify-center [font-family:'Aldrich',Helvetica] font-normal text-white text-3xl text-center tracking-[0] leading-[32.0px]">
        Pronto para elevar a eficiência da sua exportação?
      </div>

      {/* CTA section description */}
      <div className="absolute top-[2717px] left-[calc(50.00%_-_338px)] h-[13px] flex items-center justify-center [font-family:'Work_Sans',Helvetica] font-normal text-[#d9d9d9] text-[11px] text-center tracking-[0] leading-[normal] whitespace-nowrap">
        Entre em contato com nossa equipe comercial e veja como a Log Prime pode
        ajudar a sua empresa a crescer com segurança
      </div>

      {/* CTA section buttons */}
      <Button className="absolute top-[2753px] left-[calc(50.00%_-_198px)] w-[125px] h-[33px] bg-[#ff6100] hover:bg-[#e55700] rounded-[9px] p-0 border-0"></Button>

      <Button className="absolute top-[2753px] left-[calc(50.00%_-_63px)] w-[125px] h-[33px] bg-[#ff6100] hover:bg-[#e55700] rounded-[9px] p-0 border-0"></Button>

      <Button className="absolute top-[2753px] left-[calc(50.00%_+_72px)] w-[125px] h-[33px] bg-[#ff6100] hover:bg-[#e55700] rounded-[9px] p-0 border-0"></Button>

      {/* Feature badges for "Quem Somos" section */}
      {featureBadges.map((badge) => (
        <div
          key={badge.title}
          className={`flex items-center gap-[9.78px] absolute ${badge.top} left-[741px]`}
        >
          <img
            className="relative w-[29.34px] h-[29.34px]"
            alt="Overlay"
            src={badge.img}
          />
          <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex items-center w-fit mt-[-0.61px] [font-family:'Aldrich',Helvetica] font-normal text-[#001e42] text-[11px] tracking-[-0.28px] leading-[17.1px] whitespace-nowrap">
                {badge.title}
              </div>
            </div>
            <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
              <div className="relative flex items-center w-fit mt-[-0.61px] [font-family:'Work_Sans',Helvetica] font-normal text-[#001e42] text-[8.6px] tracking-[0] leading-[12.2px] whitespace-nowrap">
                {badge.desc}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Hero section background */}
      <div className="absolute top-[51px] left-0 w-[1324px] h-[482px] bg-[#001e42] bg-[url(/figmaAssets/rectangle-102.png)] bg-cover bg-[50%_50%]">
        <img
          className="absolute top-[-42167px] left-[-25409px] w-[1324px] h-[482px]"
          alt="Rectangle"
        />
        <img
          className="absolute top-0 left-[486px] w-[838px] h-[482px]"
          alt="Mask group"
          src="/figmaAssets/mask-group.png"
        />
        <img
          className="absolute top-[calc(50.00%_-_210px)] left-[calc(50.00%_-_19px)] w-[625px] h-[255px]"
          alt="Mask group"
          src="/figmaAssets/mask-group-1.png"
        />
        <img
          className="absolute top-[74px] left-[472px] w-[852px] h-[408px]"
          alt="Caminho LP LOG PRIME"
          src="/figmaAssets/caminh-o-lp-log-prime-na-estrada-photoroom-1.png"
        />
      </div>

      {/* Hero section content */}
      <div className="absolute top-[174px] left-[230px] w-[401px] h-[236px]">
        {/* Hero primary CTA button */}
        <Button className="absolute top-[203px] left-0 w-[156px] h-[33px] bg-[#ff6100] hover:bg-[#e55700] rounded-[9px] p-0 border-0"></Button>

        {/* Hero secondary CTA button */}
        <Button
          variant="outline"
          className="absolute top-[203px] left-[170px] w-[156px] h-[33px] rounded-[9px] border border-solid border-[#ff6600] bg-transparent hover:bg-transparent text-[#ff6600] p-0"
        ></Button>

        {/* Hero title */}
        <div className="absolute top-0 left-0 w-[397px] h-[93px] [font-family:'Aldrich',Helvetica] font-normal text-[#ff6100] text-3xl tracking-[0] leading-[32.0px]">
          Logística de Alto Padrão:
          <br />
          Sua Conexão Estratégica em Pernambuco
        </div>

        {/* Hero description */}
        <div className="absolute top-[103px] left-0 w-[309px] h-[76px] flex items-center [font-family:'Work_Sans',Helvetica] font-normal text-white text-[15.3px] tracking-[0] leading-[18.7px]">
          Unimos 15 anos de expertise, segurança e pontualidade para simplificar
          sua distribuição no interior e na região metropolitana.
        </div>
      </div>

      {/* Fixed navigation header */}
      <header className="fixed top-0 left-[calc(50.00%_-_662px)] w-[1323px] h-[70px] flex bg-[#0a2443f2] shadow-[0px_3.39px_5.08px_-3.39px_#0000001a,0px_8.47px_12.7px_-2.54px_#0000001a] backdrop-blur-[5.08px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(5.08px)_brightness(100%)] z-50">
        <div className="w-[1185.6px] ml-[51.2px] flex">
          <div className="w-[1089.58px] h-[67.75px] ml-[13.5px] relative">
            {/* Logo */}
            <div className="inline-flex items-center absolute top-[calc(50.00%_-_20px)] left-[107px]">
              <div className="relative w-[40.65px] h-[40.65px] z-[2]" />
              <img
                className="relative w-[72.33px] h-[28.26px] z-[1]"
                alt="Group"
                src="/figmaAssets/group-67-1.png"
              />
              <div className="inline-flex flex-col items-start pl-[10.16px] pr-0 py-0 relative flex-[0_0_auto] z-0">
                <div className="relative w-[37.26px] h-[23.71px]" />
              </div>
            </div>

            {/* Navigation links */}
            <nav className="inline-flex items-center gap-[3.39px] absolute top-[calc(50.00%_-_15px)] left-[249px]">
              {navLinks.map((link) => (
                <button
                  key={link}
                  className="inline-flex flex-col items-center justify-center px-[13.55px] py-[6.77px] relative flex-[0_0_auto] bg-transparent border-0 cursor-pointer"
                >
                  <span className="relative flex items-center justify-center w-fit mt-[-0.85px] [font-family:'Work_Sans',Helvetica] font-medium text-[#ffffffcc] text-[11.9px] text-center tracking-[0] leading-[16.9px] whitespace-nowrap">
                    {link}
                  </span>
                </button>
              ))}
            </nav>

            {/* CTA button */}
            <div className="inline-flex items-center gap-[13.55px] absolute top-[calc(50.00%_-_20px)] left-[865px]">
              <Button className="h-[40.65px] justify-center px-[27.1px] py-0 bg-[#ff6600] hover:bg-[#e55700] rounded-[10.16px] inline-flex items-center relative flex-[0_0_auto] border-0">
                <span className="relative flex items-center justify-center w-fit [font-family:'Aldrich',Helvetica] font-normal text-white text-[13.5px] text-center tracking-[0.68px] leading-[20.3px] whitespace-nowrap">
                  SOLICITAR COTAÇÃO
                </span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Scroll indicator / floating button */}
      <img
        className="fixed top-[516px] left-[645px] w-[34px] h-[34px]"
        alt="Group"
        src="/figmaAssets/group-106.png"
      />
    </div>
  );
};
