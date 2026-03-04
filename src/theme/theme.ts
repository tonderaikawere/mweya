export type AppTheme = {
  fam: {
    medium: string;
    bolder: string;
    regular: string;
    italic: string;
    bold: string;
    bla: string;
  };
  color: {
    grey: string;
    blue: string;
    white: string;
  };
};

const theme: AppTheme = {
  fam: {
    medium: 'Medium',
    bolder: 'Bolder',
    regular: 'Regular',
    italic: 'Italic',
    bold: 'Bold',
    bla: 'Black',
  },
  color: {
    grey: 'rgb(83,86,90)',
    blue: 'rgb(0,156,207)',
    white: '#f3f3f3',
  },
};

export default theme;
