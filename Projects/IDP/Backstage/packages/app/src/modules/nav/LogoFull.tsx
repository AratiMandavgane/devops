import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    height: 30,
    whiteSpace: 'nowrap',
  },
  mark: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    borderRadius: 7,
    backgroundColor: '#7df3e1',
    color: '#172b4d',
    fontSize: 17,
    fontWeight: 800,
  },
  text: {
    color: '#7df3e1',
    fontSize: 19,
    fontWeight: 700,
    letterSpacing: '-0.5px',
  },
});

export const LogoFull = () => {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <span className={classes.mark}>P</span>
      <span className={classes.text}>Platform Hub</span>
    </div>
  );
};
