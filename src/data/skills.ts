export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Publishing',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Sass', 'Bootstrap', 'jQuery', 'GSAP'],
  },
  {
    title: 'with Frontend',
    skills: ['Vue', 'Node', 'Nuxt', 'Vuetify', 'BootstrapVue', 'Quasar', 'Vant'],
  },
  {
    title: 'with Design',
    skills: ['Figma', 'Zeplin', 'Photoshop', 'Illustrator', 'XD'],
  },
  {
    title: 'Version Control',
    skills: ['Git', 'GitHub', 'GitLab'],
  },
];
