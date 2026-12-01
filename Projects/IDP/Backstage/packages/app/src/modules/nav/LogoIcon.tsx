import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles({
  svg: {
    width: 30,
    height: 30,
  },
});

export const LogoIcon = () => {
  const classes = useStyles();

  return (
    <svg
      className={classes.svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="9"
        fill="#7df3e1"
      />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fontSize="23"
        fontWeight="800"
        fill="#172b4d"
        fontFamily="Arial, sans-serif"
      >
        P
      </text>
    </svg>
  );
};
