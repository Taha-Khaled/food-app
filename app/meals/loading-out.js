import classes from "./page.module.css";

export default function mealsLoadingPage() {
  return <p className={classes.loading}>fetching meals...</p>;
}