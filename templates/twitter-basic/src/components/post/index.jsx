import { Fragment } from 'react';
import Info from '../info';
import { useTemplateVal, FittedText } from '@dsplay/react-template-utils';

function highlight(text = '', { hashtagColor, linkColor, mentionColor }) {

    const hashtagRegex = /(#[^\s]+)/g;
    text = text.replace(hashtagRegex, function(url) {
        return `<span class="hashtag" style="color: ${hashtagColor}">${url}</span>`;
    });

    const urlRegex = /(https?:\/\/[^\s]+)/g;
    text = text.replace(urlRegex, function(url) {
        return `<a href="${url}" style="color: ${linkColor};">${url}</a>`;
    });

    const mentionRegex = /(@[^\s]+)/g;
    text = text.replace(mentionRegex, function(url) {
        return `<span class="mention" style="color: ${mentionColor}">${url}</span>`;
    });

    return text;
}

function PostContent({
    id,
    text,
    info,
    ratio,
    banner,
}) {
    const hashtagColor = useTemplateVal('hashtag_color', '#FFFF99');
    const linkColor = useTemplateVal('link_color', '#B9D0FF');
    const mentionColor = useTemplateVal('mention_color', '#FFFF99');
    const primaryColor = useTemplateVal('primary_color', 'white');
    const textColor = useTemplateVal('text_color', primaryColor);

    if (banner) {
        // the strip: the text takes the biggest size that holds in three lines (measured as drawn), never the size by length of the other formats
        return (
            <Fragment>
                <div className="text-wrapper" key={id}>
                    <FittedText as="div" className="post-text" text={text} max={0.8} min={0.45} lines={3} style={{ color: textColor }}>
                        <span dangerouslySetInnerHTML={{ __html: highlight(text, { hashtagColor, linkColor, mentionColor }) }} />
                    </FittedText>
                </div>
                <Info {...info} />
            </Fragment>
        );
    }

    return (
        <Fragment>
            <div className="text-wrapper" key={id}>
                <div className="text-ratio" style={{ fontSize: `${ratio}em` }}>
                    <div style={{ color: textColor }} className="post-text" dangerouslySetInnerHTML={{ __html: highlight(text, { hashtagColor, linkColor, mentionColor }) }} />
                </div>
            </div> 
            <Info {...info} />
        </Fragment>
    );
}

const PostMedia = ({
    type,
    urls: {
        md: url,
    },
    className,
}) => (
    <div className={`media ${className}`} style={{ backgroundImage: `url("${url}")`}}>
        { type === 'video' && <div className="playWrapper"/> }
    </div>
);



function Post({
    text = '',
    media,
    id,
    banner,
    ...info
}) {

    const withMedia = !banner && media && media.length > 0;

    const sizeMap = {
        '20': 3,
        '50': 2.5,
        '75': 2.3,
        '100': 2,
        '140': 1.5,
        '200': 1,
    };

    let ratio = 1;

    const sizeKeys = Object.keys(sizeMap);
    for (let i = 0; i < sizeKeys.length; i++) {
        if (text.length <= +sizeKeys[i]) {
            ratio = sizeMap[sizeKeys[i]];
            break;
        }
    }

    return (
        <div className={`post ${withMedia ? 'with-media' : ''}`}>

            { withMedia && <PostMedia {...media[0]} className="portrait" /> }
            
            <div className="content">
                <PostContent id={id} text={text} info={info} ratio={ratio} banner={banner} />
            </div>

            { withMedia && <PostMedia {...media[0]} className="landscape" /> }
            
        </div>
    )
}

export default Post;