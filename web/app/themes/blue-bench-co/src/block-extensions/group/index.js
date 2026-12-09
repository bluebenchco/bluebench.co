import { registerBlockExtension } from '@10up/block-components'
import { ToggleControl } from '@wordpress/components'
import { textHorizontal } from '@wordpress/icons'
import {
	BlockControls
} from '@wordpress/block-editor'

function classNameGenerator(attributes) {}

function MarqueeClassToggle( props ) {
	const { attributes, setAttributes } = props

	return (
		<BlockControls group="other">
			<ToggleControl
				icon={ textHorizontal }
				label="Marquee"
				checked={ true }
			/>
		</BlockControls>
	)
}

registerBlockExtension('core/group', {
	extensionName: 'marquee',
	attributes: () => null,
	classNameGenerator: classNameGenerator,
	inlineStyleGenerator: () => null,
	Edit: MarqueeClassToggle
})
