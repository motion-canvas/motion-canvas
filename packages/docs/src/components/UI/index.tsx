import Svg from '@site/static/img/ui.svg';
import clsx from 'clsx';
import React, {ComponentProps} from 'react';
import styles from './styles.module.css';

export default function UI({className, ...props}: ComponentProps<'svg'>) {
  return <Svg className={clsx(styles.root, className)} {...props} />;
}
