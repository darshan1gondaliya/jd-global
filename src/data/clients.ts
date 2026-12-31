// Clients of JD Electrical & Trading, the sister company, from its printed brochure.
// Logos are 320x160 WebP files in src/clients, already trimmed and evenly sized.
// To add a client, put its logo there and add a line here.
const LOGOS = import.meta.glob<string>('../clients/*.webp', {
  eager: true,
  query: '?no-inline',
  import: 'default',
});

const client = (name: string, file: string) => ({ name, logo: LOGOS[`../clients/${file}.webp`] });

export const CLIENTS = [
  client('Tata', 'tata'),
  client('Torrent Power', 'torrent-power'),
  client('Avaada', 'avaada'),
  client('GETCO', 'getco'),
  client('Mahindra Teqo', 'mahindra-teqo'),
  client('Amplus Solar', 'amplus-solar'),
  client('Azure Power', 'azure-power'),
  client('juwi', 'juwi'),
  client('Juniper Green Energy', 'juniper-green-energy'),
  client('Harsha Engineers', 'harsha-engineers'),
  client('Stride Climate Investments', 'stride-climate-investments'),
  client('Lanco', 'lanco'),
  client('NSL Infratech', 'nsl-infratech'),
  client('Mitarsh Energy', 'mitarsh-energy'),
  client('Avatar Solar', 'avatar-solar'),
  client('Uniblue', 'uniblue'),
  client('APCA', 'apca'),
];
