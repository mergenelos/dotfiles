#!/usr/bin/env sh

# Battery is here bcause the ICON_COLOR doesn't play well with all background colors

PERCENTAGE=$(pmset -g batt | grep -Eo "\d+%" | cut -d% -f1)
CHARGING=$(pmset -g batt | grep 'AC Power')

if [ $PERCENTAGE = "" ]; then
    exit 0
fi

case ${PERCENTAGE} in
[8-9][0-9] | 100)
    ICON=""
    ICON_COLOR=0xffa6da95
    ICON_PADDING_LEFT=8
    ;;
7[0-9])
    ICON=""
    ICON_COLOR=0xffeed49f
    ICON_PADDING_LEFT=8
    ;;
[4-6][0-9])
    ICON=""
    ICON_COLOR=0xfff5a97f
    ICON_PADDING_LEFT=8
    ;;
[1-3][0-9])
    ICON=""
    ICON_COLOR=0xffee99a0
    ICON_PADDING_LEFT=8
    ;;
[0-9])
    ICON=""
    ICON_COLOR=0xffed8796
    ICON_PADDING_LEFT=8
    ;;
esac

if [[ $CHARGING != "" ]]; then
    ICON=""
    ICON_COLOR=0xffeed49f
    ICON_PADDING_LEFT=10
fi

sketchybar --set $NAME \
    icon=$ICON \
    icon.color=${ICON_COLOR}\
    icon.padding_left=$ICON_PADDING_LEFT

#label="${PERCENTAGE}%" \