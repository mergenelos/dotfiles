#!/usr/bin/env zsh

case ${INFO} in
[0-5])
    ICON="0"
    ICON_PADDING_RIGHT=5
    ;;
[7-9])
    ICON="1"
    ICON_PADDING_RIGHT=5
    ;;
*)
    ICON="2"
    ICON_PADDING_RIGHT=5
    ;;
esac

sketchybar --set $NAME icon=$ICON icon.padding_left=$ICON_PADDING_RIGHT label="$($INFO%)"
