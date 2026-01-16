import { createShapeId, Tldraw, toRichText } from 'tldraw'
import 'tldraw/tldraw.css'

export default function ArrowLabelsExample() {
	return (
		<div className="tldraw__editor">
			<Tldraw
				onMount={(editor) => {
					// [1]
					editor.createShapes([
						{
							id: createShapeId(),
							type: 'arrow',
							x: 100,
							y: 100,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 250, y: 0 },
								richText: toRichText('Start position'),
								labelPosition: 0,
								labelColor: 'blue',
							},
						},
						{
							id: createShapeId(),
							type: 'arrow',
							x: 100,
							y: 200,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 250, y: 0 },
								richText: toRichText('Middle position'),
								labelPosition: 0.5,
								labelColor: 'green',
							},
						},
						{
							id: createShapeId(),
							type: 'arrow',
							x: 100,
							y: 300,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 250, y: 0 },
								richText: toRichText('End position'),
								labelPosition: 1,
								labelColor: 'red',
							},
						},
					])

					// [2]
					editor.createShapes([
						{
							id: createShapeId(),
							type: 'arrow',
							x: 450,
							y: 100,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 200, y: 100 },
								richText: toRichText('Sans font'),
								labelPosition: 0.5,
								font: 'sans',
								labelColor: 'orange',
							},
						},
						{
							id: createShapeId(),
							type: 'arrow',
							x: 450,
							y: 250,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 200, y: 100 },
								richText: toRichText('Serif font'),
								labelPosition: 0.5,
								font: 'serif',
								labelColor: 'violet',
							},
						},
						{
							id: createShapeId(),
							type: 'arrow',
							x: 700,
							y: 100,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 200, y: 100 },
								richText: toRichText('Mono font'),
								labelPosition: 0.5,
								font: 'mono',
								labelColor: 'light-blue',
							},
						},
						{
							id: createShapeId(),
							type: 'arrow',
							x: 700,
							y: 250,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 200, y: 100 },
								richText: toRichText('Draw font'),
								labelPosition: 0.5,
								font: 'draw',
								labelColor: 'yellow',
							},
						},
					])

					// [3]
					editor.createShape({
						id: createShapeId(),
						type: 'arrow',
						x: 100,
						y: 450,
						props: {
							start: { x: 0, y: 0 },
							end: { x: 400, y: 0 },
							bend: 50,
							richText: toRichText('Curved arrow label'),
							labelPosition: 0.5,
							labelColor: 'light-red',
						},
					})

					// [4]
					editor.createShapes([
						{
							id: createShapeId(),
							type: 'arrow',
							x: 550,
							y: 450,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 150, y: 100 },
								color: 'black',
								richText: toRichText('Red label'),
								labelPosition: 0.5,
								labelColor: 'red',
							},
						},
						{
							id: createShapeId(),
							type: 'arrow',
							x: 750,
							y: 450,
							props: {
								start: { x: 0, y: 0 },
								end: { x: 150, y: 100 },
								color: 'blue',
								richText: toRichText('Orange label'),
								labelPosition: 0.5,
								labelColor: 'orange',
							},
						},
					])
				}}
			/>
		</div>
	)
}

/*
[1] The labelPosition property controls where the label appears along the arrow:
    - 0 = at the start of the arrow
    - 0.5 = in the middle of the arrow
    - 1 = at the end of the arrow
    Any value between 0 and 1 is valid

[2] The font property accepts these values: 'sans', 'serif', 'mono', or 'draw'
    Each provides a different visual style for the label text

[3] The bend property creates a curved arrow. Labels follow the curve of the arrow
    and are positioned according to labelPosition along that curve

[4] The labelColor property can be set independently from the arrow's color property,
    allowing you to create visual distinctions between the arrow and its label
*/
