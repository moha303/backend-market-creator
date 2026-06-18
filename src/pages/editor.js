import { useEffect, useRef ,useState } from "react";
import {Joyride} from 'react-joyride';
import grapesjs from "grapesjs";
import"../style/grapesjs.css";
import 'grapesjs/dist/css/grapes.min.css';
import { ToastContainer , toast } from "react-toastify";
import Swal from "sweetalert2"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import { URL } from "../component/global";
import { time } from "framer-motion";
export default function Editor(){
  const [runTour, setRunTour] = useState(true);

const steps = [
  {
    target: '#blocks',
    content: 'These are your blocks. Drag them into the canvas.',
  },

  {
    target: '#ok',
    content: 'This is your editor canvas.',
  },

  {
    target: '#yes',
    content: 'This is the Style Manager.',
  },

  {
    target: '.gjs-trt-traits',
    content: 'Traits let you edit HTML attributes.',
  },

  {
    target: '.gjs-layer-manager',
    content: 'Manage your page structure here.',
  }
];
    const token = localStorage.getItem("token");
    const [pages,setPages]=useState(JSON.parse(localStorage.getItem("page")))
    const[editor,setEditor] = useState(null);
    const editorRef = useRef(null);
    const [show,setshow]=useState(false);
    const Navigate = useNavigate();
    useEffect(() => {
  if (!editorRef.current) {
    const editorInstance = grapesjs.init({
      container: "#ok",
      fromElement: false,
      height: "100%",
      dragMode:"translate",
      width: "auto",
      storageManager:true,
      
      panels:{
        id:"panel_devices",
        el:".panel_devices",
        visible:false,
        buttons:[]
      },
      panels:{
        id: 'title',
        visible: true,
        container:'#yes',
      },
      selectorManager:{
        selectedName:''
      },
      styleManager:{
        container:'title',
        sectors: [
      {
        name: 'Layout & Dimensions',
        open: true,
        buildProps: ['width', 'height', 'min-width', 'min-height', 'max-width', 'max-height'],
        properties: [
          { property: 'width', type: 'slider', units: ['px', '%', 'vw', 'rem'], min: 0, max: 1200, step: 1, name: 'Width' },
          { property: 'height', type: 'slider', units: ['px', '%', 'vh', 'rem'], min: 0, max: 800, step: 1, name: 'Height' },
          { property: 'min-width', type: 'slider', units: ['px', '%'], min: 0, max: 1200, name: 'Min Width' },
          { property: 'min-height', type: 'slider', units: ['px', '%'], min: 0, max: 800, name: 'Min Height' },
          { property: 'max-width', type: 'slider', units: ['px', '%'], min: 0, max: 1200, name: 'Max Width' },
          { property: 'max-height', type: 'slider', units: ['px', '%'], min: 0, max: 800, name: 'Max Height' },
          { property: 'display', type: 'select', name: 'Display',
            options: [
              { id: 'block', name: 'Block' },
              { id: 'flex', name: 'Flexbox' },
              { id: 'grid', name: 'Grid' },
              { id: 'inline-block', name: 'Inline Block' },
              { id: 'inline-flex', name: 'Inline Flex' },
              { id: 'none', name: 'Hidden' }
            ]
          }
        ]
      },
      {
        name: 'Spacing',
        open: true,
        properties: [
          {
            property: 'margin', type: 'composite', name: 'Margin',
            properties: [
              { property: 'margin-top', name: 'Top', type: 'integer', units: ['px', 'rem', '%'], defaults: 0 },
              { property: 'margin-right', name: 'Right', type: 'integer', units: ['px', 'rem', '%'], defaults: 0 },
              { property: 'margin-bottom', name: 'Bottom', type: 'integer', units: ['px', 'rem', '%'], defaults: 0 },
              { property: 'margin-left', name: 'Left', type: 'integer', units: ['px', 'rem', '%'], defaults: 0 }
            ]
          },
          {
            property: 'padding', type: 'composite', name: 'Padding',
            properties: [
              { property: 'padding-top', name: 'Top', type: 'integer', units: ['px', 'rem', '%'], defaults: 0 },
              { property: 'padding-right', name: 'Right', type: 'integer', units: ['px', 'rem', '%'], defaults: 0 },
              { property: 'padding-bottom', name: 'Bottom', type: 'integer', units: ['px', 'rem', '%'], defaults: 0 },
              { property: 'padding-left', name: 'Left', type: 'integer', units: ['px', 'rem', '%'], defaults: 0 }
            ]
          }
        ]
      },
      {
        name: 'Typography',
        open: true,
        buildProps: ['font-family', 'font-size', 'font-weight', 'line-height', 'text-align', 'color', 'letter-spacing'],
        properties: [
          {
            property: 'font-family', type: 'select', name: 'Font Family',
            options: [
              { id: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', name: 'System Default' },
              { id: 'Arial, Helvetica, sans-serif', name: 'Arial' },
              { id: '"Helvetica Neue", Helvetica, Arial, sans-serif', name: 'Helvetica' },
              { id: '"Times New Roman", Times, serif', name: 'Times New Roman' },
              { id: 'Georgia, serif', name: 'Georgia' },
              { id: '"Courier New", Courier, monospace', name: 'Courier New' }
            ]
          },
          { property: 'font-size', type: 'slider', units: ['px', 'rem', 'em'], min: 8, max: 72, step: 1, name: 'Font Size' },
          {
            property: 'font-weight', type: 'select', name: 'Font Weight',
            options: [
              { id: '100', name: 'Thin (100)' },
              { id: '300', name: 'Light (300)' },
              { id: '400', name: 'Regular (400)' },
              { id: '500', name: 'Medium (500)' },
              { id: '600', name: 'Semi Bold (600)' },
              { id: '700', name: 'Bold (700)' },
              { id: '800', name: 'Extra Bold (800)' },
              { id: '900', name: 'Black (900)' }
            ]
          },
          { property: 'line-height', type: 'slider', units: ['px', 'rem', 'none'], min: 0.8, max: 2.5, step: 0.1, name: 'Line Height' },
          {
            property: 'text-align', type: 'radio', name: 'Text Align',
            defaults: 'left',
            options: [
              { id: 'left', name: 'Left' },
              { id: 'center', name: 'Center' },
              { id: 'right', name: 'Right' },
              { id: 'justify', name: 'Justify' }
            ]
          },
          { property: 'color', type: 'color', name: 'Text Color' },
          { property: 'letter-spacing', type: 'slider', units: ['px', 'em'], min: -2, max: 10, step: 0.5, name: 'Letter Spacing' },
          {
            property: 'text-decoration', type: 'select', name: 'Text Decoration',
            options: [
              { id: 'none', name: 'None' },
              { id: 'underline', name: 'Underline' },
              { id: 'line-through', name: 'Line Through' },
              { id: 'overline', name: 'Overline' }
            ]
          },
          {
            property: 'text-transform', type: 'select', name: 'Text Transform',
            options: [
              { id: 'none', name: 'None' },
              { id: 'uppercase', name: 'UPPERCASE' },
              { id: 'lowercase', name: 'lowercase' },
              { id: 'capitalize', name: 'Capitalize' }
            ]
          }
        ]
      },
      {
        name: 'Background',
        open: false,
        properties: [
          { property: 'background-color', type: 'color', name: 'Background Color' },
          { property: 'background-image', type: 'file', name: 'Background Image' },
          {
            property: 'background-size', type: 'select', name: 'Background Size',
            options: [
              { id: 'cover', name: 'Cover' },
              { id: 'contain', name: 'Contain' },
              { id: 'auto', name: 'Auto' }
            ]
          },
          {
            property: 'background-repeat', type: 'select', name: 'Background Repeat',
            options: [
              { id: 'no-repeat', name: 'No Repeat' },
              { id: 'repeat', name: 'Repeat' },
              { id: 'repeat-x', name: 'Repeat X' },
              { id: 'repeat-y', name: 'Repeat Y' }
            ]
          },
          {
            property: 'background-position', type: 'select', name: 'Background Position',
            options: [
              { id: 'center', name: 'Center' },
              { id: 'top', name: 'Top' },
              { id: 'bottom', name: 'Bottom' },
              { id: 'left', name: 'Left' },
              { id: 'right', name: 'Right' },
              { id: 'top left', name: 'Top Left' },
              { id: 'top right', name: 'Top Right' },
              { id: 'bottom left', name: 'Bottom Left' },
              { id: 'bottom right', name: 'Bottom Right' }
            ]
          }
        ]
      },
      {
        name: 'Borders & Radius',
        open: false,
        properties: [
          {
            property: 'border', type: 'composite', name: 'Border',
            properties: [
              { property: 'border-width', type: 'integer', units: ['px'], defaults: 0, name: 'Width' },
              {
                property: 'border-style', type: 'select', defaults: 'solid', name: 'Style',
                options: [
                  { id: 'none', name: 'None' },
                  { id: 'solid', name: 'Solid' },
                  { id: 'dashed', name: 'Dashed' },
                  { id: 'dotted', name: 'Dotted' },
                  { id: 'double', name: 'Double' }
                ]
              },
              { property: 'border-color', type: 'color', name: 'Color' }
            ]
          },
          {
            property: 'border-radius', type: 'composite', name: 'Border Radius',
            properties: [
              { property: 'border-top-left-radius', name: 'Top Left', type: 'integer', units: ['px', '%'], defaults: 0 },
              { property: 'border-top-right-radius', name: 'Top Right', type: 'integer', units: ['px', '%'], defaults: 0 },
              { property: 'border-bottom-right-radius', name: 'Bottom Right', type: 'integer', units: ['px', '%'], defaults: 0 },
              { property: 'border-bottom-left-radius', name: 'Bottom Left', type: 'integer', units: ['px', '%'], defaults: 0 }
            ]
          }
        ]
      },
      {
        name: 'Flexbox',
        open: false,
        properties: [
          {
            property: 'flex-direction', type: 'select', name: 'Direction',
            options: [
              { id: 'row', name: 'Row →' },
              { id: 'row-reverse', name: 'Row ←' },
              { id: 'column', name: 'Column ↓' },
              { id: 'column-reverse', name: 'Column ↑' }
            ]
          },
          {
            property: 'justify-content', type: 'select', name: 'Justify Content',
            options: [
              { id: 'flex-start', name: 'Start' },
              { id: 'center', name: 'Center' },
              { id: 'flex-end', name: 'End' },
              { id: 'space-between', name: 'Space Between' },
              { id: 'space-around', name: 'Space Around' },
              { id: 'space-evenly', name: 'Space Evenly' }
            ]
          },
          {
            property: 'align-items', type: 'select', name: 'Align Items',
            options: [
              { id: 'stretch', name: 'Stretch' },
              { id: 'flex-start', name: 'Start' },
              { id: 'center', name: 'Center' },
              { id: 'flex-end', name: 'End' },
              { id: 'baseline', name: 'Baseline' }
            ]
          },
          { property: 'gap', type: 'slider', units: ['px', 'rem'], min: 0, max: 50, step: 1, name: 'Gap' }
        ]
      },
      {
        name: 'Effects',
        open: false,
        properties: [
          { property: 'opacity', type: 'slider', min: 0, max: 1, step: 0.01, name: 'Opacity' },
          {
            property: 'filter',
            name:'filter(blur(val), brightness, Contrast, Grayscale, Hue Rotate, Invert, Saturate, Sepia)',
  type: 'filter',
  defaults: 'none',
  full: true,
          },
          {property:'transition',
            type:"integer",
            units:['s'],
            default:0,
            name:'transition'
          },
          {
            property: 'box-shadow', type: 'stack', name: 'Box Shadow',
            preview: true,
            properties: [
              { property: 'shadow-x', type: 'integer', units: ['px'], default: 0, name: 'X Offset' },
              { property: 'shadow-y', type: 'integer', units: ['px'], default: 0, name: 'Y Offset' },
              { property: 'shadow-blur', type: 'integer', units: ['px'], default: 0, name: 'Blur' },
              { property: 'shadow-spread', type: 'integer', units: ['px'], default: 0, name: 'Spread' },
              { property: 'shadow-color', type: 'color', default: 'rgba(0,0,0,0.2)', name: 'Color' }
            ]
          },
          {
            property: 'text-shadow', type: 'stack', name: 'Text Shadow',
            preview: true,
            properties: [
              { property: 'shadow-x', type: 'integer', units: ['px'], default: 0, name: 'X Offset' },
              { property: 'shadow-y', type: 'integer', units: ['px'], default: 0, name: 'Y Offset' },
              { property: 'shadow-blur', type: 'integer', units: ['px'], default: 0, name: 'Blur' },
              { property: 'shadow-color', type: 'color', default: 'rgba(0,0,0,0.2)', name: 'Color' }
            ]
          }
        ]
      },
      {
        name: 'Positioning',
        open: false,
        properties: [
          {
            property: 'position', type: 'select', name: 'Position',
            options: [
              { id: 'static', name: 'Static' },
              { id: 'relative', name: 'Relative' },
              { id: 'absolute', name: 'Absolute' },
              { id: 'fixed', name: 'Fixed' },
              { id: 'sticky', name: 'Sticky' }
            ]
          },
          { property: 'top', type: 'slider', units: ['px', '%', 'vh'], name: 'Top' },
          { property: 'right', type: 'slider', units: ['px', '%', 'vw'], name: 'Right' },
          { property: 'bottom', type: 'slider', units: ['px', '%', 'vh'], name: 'Bottom' },
          { property: 'left', type: 'slider', units: ['px', '%', 'vw'], name: 'Left' },
          { property: 'z-index', type: 'integer', min: -999, max: 999, step: 1, name: 'Z Index' }
        ]
      },
      {
  name: 'Animations',
  open: false,

  properties: [
    {
      property: 'animation-name',
      type: 'select',
      defaults: 'none',

      options: [
        { value: 'none', name: 'None' },
        { value: 'fadeIn', name: 'Fade In' },
        { value: 'slideInLeft', name: 'Slide Left' },
        { value: 'zoomIn', name: 'Zoom In' },
      ]
    },

    {
      property: 'animation-duration',
      type: 'number',
      units: ['s'],
      defaults: '1',
    },
    {
      property:'animation-iteration-count',
      type:'select',
      default:'non infinite',
      options:[{value:'0',name:'non infinte'},{value:'infinite',name:'infinite'}],
    },

    {
      property: 'animation-delay',
      type: 'number',
      units: ['s'],
      defaults: '0',
    },

    {
      property: 'animation-iteration-count',
      type: 'integer',
      defaults: 1,
    },

    {
      property: 'animation-timing-function',
      type: 'select',
      defaults: 'ease',

      options: [
        { value: 'ease', name: 'Ease' },
        { value: 'linear', name: 'Linear' },
        { value: 'ease-in', name: 'Ease In' },
        { value: 'ease-out', name: 'Ease Out' },
        { value: 'ease-in-out', name: 'Ease In Out' },
      ]
    }
  ]
}
    ]
      },
      
      
      blockManager: {
        appendTo: "#blocks",
        
        blocks:[
          {
    id: "box",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="width:20px;height:20px;border:2px solid #444;"></div>
        <div style="font-size:12px;margin-top:4px;">Box</div>
      </div>
    `,
    category: "Basics",
    content: {
      type: "default",
      style: {
        padding: "20px",
        minHeight: "100px",
        border: "2px dashed #d1d5db",
        backgroundColor: "#ffffff",
        borderRadius: "8px",
        boxSizing: "border-box",
      },
      traits:[{
        type: "text",
        name: "name",
        label: "Name",
      },],
      components: [
        {
          type: "text",
          
          content: "Drop components here",
        },
      ],
    },
  },

  {
    id: "text",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;font-weight:bold;"></div>
        <div style="font-size:12px;margin-top:4px;">Text</div>
      </div>
    `,
    category: "Basics",
    content: {
      type: "text",
      content: "Edit this text",
      style: {
        fontSize: "16px",
        color: "#374151",
        padding: "5px",
        lineHeight: "1.6",
      },
    },
  },

  {
    id: "paragraph",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">¶</div>
        <div style="font-size:12px;margin-top:4px;">Paragraph</div>
      </div>
    `,
    category: "Basics",
    content: {
      type: "text",
      droppable: true,
      content:
        "<p></p>",
      style: {
        fontSize: "15px",
        color: "#4b5563",
        lineHeight: "1.8",
      },
      
    },
  },

  {
    id: "table",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">▦</div>
        <div style="font-size:12px;margin-top:4px;">Table</div>
      </div>
    `,
    category: "Basics",
    content: {
      type: "default",
      components: `
        <table style="width:100%;border-collapse:collapse;">
          <thead>
            <tr>
              <th style="border:1px solid #d1d5db;padding:10px;background:#f3f4f6;">Header 1</th>
              <th style="border:1px solid #d1d5db;padding:10px;background:#f3f4f6;">Header 2</th>
              <th style="border:1px solid #d1d5db;padding:10px;background:#f3f4f6;">Header 3</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border:1px solid #d1d5db;padding:10px;">Data</td>
              <td style="border:1px solid #d1d5db;padding:10px;">Data</td>
              <td style="border:1px solid #d1d5db;padding:10px;">Data</td>
            </tr>
            <tr>
              <td style="border:1px solid #d1d5db;padding:10px;">Data</td>
              <td style="border:1px solid #d1d5db;padding:10px;">Data</td>
              <td style="border:1px solid #d1d5db;padding:10px;">Data</td>
            </tr>
          </tbody>
        </table>
      `,
    },
  },

  {
    id: "image",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">🖼️</div>
        <div style="font-size:12px;margin-top:4px;">Image</div>
      </div>
    `,
    category: "Basics",
    content: {
      type: "image",
      src: "https://placehold.co/600x400",
      alt: "Placeholder Image",
      style: {
        display: "block",
        maxWidth: "100%",
        width: "100%",
        height: "auto",
        borderRadius: "8px",
      },
    },
  },
]
      },
      
      canvas:{
        styles:[
            '../style/login.css',
        ]
      }
    });
    editorInstance.Components.addType('my-card', {
  model: {
    defaults: {
      tagName: 'div',
      resizable: true,  
      components: '<div class="card-content">Resize me!</div>',
      style: {
        width: '200px',
        height: '150px',
        background: '#f0f0f0',
        border: '1px solid #ccc'
      }
    }
  }
})
editorInstance.addStyle(`
@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes slideInLeft {
  from {
    transform: translateX(-50px);
    opacity: 0;
  }

  to {
    transform: translateX(0);
    opacity: 1;
  }
}
@keyframes zoomIn {
  from {
    height : 20px;
    width: auto;
  }

  to {
    height : 100vh;
    width: auto;
  }
}
`);
editorInstance.DomComponents.addType('custom-input', {
  model: {
    defaults: {
      tagName: 'input',
      attributes: {
        type: 'text',
        placeholder: 'Enter text'
      },

      traits: [
        {
          type: 'text',
          label: 'Name',
          name: 'name'
        },

        {
          type: 'text',
          label: 'Placeholder',
          name: 'placeholder'
        },

        {
          type: 'text',
          label: 'ID',
          name: 'id'
        },

        {
          type: 'text',
          label: 'Class',
          name: 'class'
        }
      ]
    }
  }
});

editorInstance.on("component:selected",(component)=>{
  if(component.get('tagName') == "select"){
    const ok =prompt("write the option")
    if(ok != null){
      component.append(
        {
    
      tagName:"option",
      type: "text",
      content: ok,
      attributes:{value:ok}
  },
      );
    }
    
  }
  
})
editorInstance.Blocks.add("textblock",textBlocks)
editorInstance.Blocks.add("mediablock" , mediaBlocks);
editorInstance.Blocks.add("inputs",inputs);
editorInstance.Blocks.add("preparedblock",shopBlocks)
editorInstance.on("component:selected", (component) => {
  component.set("resizable", true);
  
  
});
    if(!pages.data){
      localStorage.setItem("gjsProject",JSON.stringify(pages.page.struct));
      localStorage.setItem("page",JSON.stringify({...pages,data: true}))
    }
    
    localStorage.setItem("nav","hide")
    
    editorRef.current = editorInstance;
    setEditor(editorInstance);
  }
}, []);

    
    return(<div className="GrapesJsApp"  >
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />
      <div className="buttons"><button className="save" onClick={()=>{Swal.fire({
  title: "Save changes?",
  text: "Choose an action",
  icon: "question",

  showCancelButton: true,
  showDenyButton: true,

  confirmButtonText: "Save And Exist",
  denyButtonText: "Save And Stay ",
  cancelButtonText: "Cancel",
  denyButtonColor:"#3085d6"
}).then((result) => {
  
  if (result.isConfirmed) {
    try{
    const ok = localStorage.getItem("gjsProject")
    const rep = axios.put(URL+"/updatepg",{
      id:pages.page.id_page,
      struct: ok
    },{
      headers: {
            Authorization: `Bearer ${token}`,
          },
    })
    toast.success("Saving And Existing ...", {
  autoClose: 1500, 
});
    window.setTimeout(()=>{Navigate("/market")},2000)
  }
  catch(error){
    console.log(error.response.data)
  }
  }
   else if (result.isDenied) {
    try{
    const ok = localStorage.getItem("gjsProject")
    const rep = axios.put(URL+"/updatepg",{
      id:pages.page.id_page,
      struct: ok
    },{
      headers: {
            Authorization: `Bearer ${token}`,
          },
    })
    toast.success("changes save succesfully")
  }
  catch(error){
    console.log(error.response.data || "error message")
  }
  } else if (result.dismiss === Swal.DismissReason.cancel) {
    console.log("Cancel");
  }
});}} >save</button><button onClick={()=>{localStorage.setItem("gjsProject",{}) ;window.location.reload()}}>cancel</button></div>
        <div className="Editor">
            <div id="yes"></div>
            <div id="blocks"></div>
            <div id="ok"></div>
        </div>
    </div>)
}
export const mediaBlocks = [
  {
    id: "video-handler",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">🎥</div>
        <div style="font-size:12px;margin-top:4px;">Video</div>
      </div>
    `,
    category: "Media",
    content: {
      type: "video",
      src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      provider: "yt",
      style: {
        width: "100%",
        minHeight: "315px",
        borderRadius: "8px",
        overflow: "hidden",
      },
    },
  },

  {
    id: "custom-image-handler",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">📁</div>
        <div style="font-size:12px;margin-top:4px;">Custom Image</div>
      </div>
    `,
    category: "Media",
    content: {
      type: "image",
      src: "https://placehold.co/800x500?text=Upload+Your+Image",
      alt: "Custom Image",
      style: {
        display: "block",
        width: "50%",
        maxWidth: "50%",
        height: "auto",
        borderRadius: "8px",
        cursor: "pointer",
      },
      traits: [
        {
          type: "text",
          name: "src",
          label: "Image URL",
          placeholder: "Paste image URL...",
        },
        {
          type: "text",
          name: "alt",
          label: "Alt Text",
        },
      ],
    },
  },
];
export const textBlocks = [
  {
    id: "title",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:20px;font-weight:bold;">H1</div>
        <div style="font-size:12px;margin-top:4px;">Title</div>
      </div>
    `,
    category: "Text",
    content: {
      type: "text",
      content: "<h1>Your Amazing Title</h1>",
      style: {
        fontSize: "42px",
        fontWeight: "700",
        color: "#111827",
        margin: "0 0 20px 0",
        lineHeight: "1.2",
      },
    },
  },

  {
    id: "subtitle",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;font-weight:600;">H2</div>
        <div style="font-size:12px;margin-top:4px;">Subtitle</div>
      </div>
    `,
    category: "Text",
    content: {
      type: "text",
      content: "<h2>Your Subtitle Goes Here</h2>",
      style: {
        fontSize: "28px",
        fontWeight: "600",
        color: "#374151",
        margin: "0 0 16px 0",
        lineHeight: "1.3",
      },
    },
  },

  {
    id: "paragraph-text",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">¶</div>
        <div style="font-size:12px;margin-top:4px;">Paragraph</div>
      </div>
    `,
    category: "Text",
    content: {
      type: "text",
      content: `
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      `,
      style: {
        fontSize: "16px",
        color: "#4b5563",
        lineHeight: "1.8",
        margin: "0 0 16px 0",
      },
    },
  },

  {
    id: "description",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">≣</div>
        <div style="font-size:12px;margin-top:4px;">Description</div>
      </div>
    `,
    category: "Text",
    content: {
      type: "text",
      content: `
        <p>
          Describe your product, service, or company here.
          Keep it short, clear, and engaging.
        </p>
      `,
      style: {
        fontSize: "14px",
        color: "#6b7280",
        lineHeight: "1.7",
        margin: "0",
      },
    },
  },

  {
    id: "unordered-list",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">•</div>
        <div style="font-size:12px;margin-top:4px;">List</div>
      </div>
    `,
    category: "Text",
    content: {
      type: "text",
      content: `
        <ul>
          <li>First item</li>
          <li>Second item</li>
          <li>Third item</li>
        </ul>
      `,
      style: {
        fontSize: "16px",
        color: "#374151",
        lineHeight: "1.8",
        paddingLeft: "24px",
      },
    },
  },

  {
    id: "ordered-list",
    label: `
      <div style="display:flex;flex-direction:column;align-items:center;padding:5px;">
        <div style="font-size:18px;">1.</div>
        <div style="font-size:12px;margin-top:4px;">Ordered</div>
      </div>
    `,
    category: "Text",
    content: {
      type: "text",
      content: `
        <ol>
          <li>Step one</li>
          <li>Step two</li>
          <li>Step three</li>
        </ol>
      `,
      style: {
        fontSize: "16px",
        color: "#374151",
        lineHeight: "1.8",
        paddingLeft: "24px",
      },
    },
  },
];
export const inputs = [
  {
    id:"input text",
    label:`<div>simple text </div>`,
    category:"inputs type",
    content:{tagName: 'input',
    type: 'text',

    attributes: {
      type: 'text',
      placeholder: 'Enter text',
    },
      traits: [
      {
        type: "text",
        name: "name",
        label: "Name",
      },
      {
        type: "text",
        name: "placeholder",
        label: "Placeholder",
      },
      {
        type: "text",
        name: "id",
        label: "ID",
      },
      {
        type: "text",
        name: "class",
        label: "Class",
      },
    ],
      
    }
  },
  {
    id:"input Number",
    label:`<div>Number input </div>`,
    category:"inputs type",
    content:{
      tagName: 'input',
    type: 'text',

    attributes: {
      type: 'number',
      placeholder: 'Enter text',
    },
      traits: [
      {
        type: "text",
        name: "name",
        label: "Name",
      },
      {
        type: "text",
        name: "placeholder",
        label: "Placeholder",
      },
      {
        type: "text",
        name: "id",
        label: "ID",
      },
      {
        type: "text",
        name: "class",
        label: "Class",
      },
    ],
      
    }
  },
  {
    id:"input checkbox",
    label:`<div>checnkbox input</div>`,
    category:"inputs type",
    content:{
      tagName: 'input',
    type: 'input',

    attributes: {
      type: 'checkbox',
    },
      traits: [
      {
        type: "text",
        name: "name",
        label: "Name",
      },
      {
        type: "text",
        name: "placeholder",
        label: "Placeholder",
      },
      {
        type: "text",
        name: "id",
        label: "ID",
      },
      {
        type: "text",
        name: "class",
        label: "Class",
      },
    ],
      
    }
  },
  {
    id:"input radio",
    label:`<div>radio input</div>`,
    category:"inputs type",
    content:{
    tagName: 'input',
    type: 'text',
    attributes: {
      type: 'radio',
    },
      traits: [
      {
        type: "text",
        name: "name",
        label: "Name",
      },
      {
        type: "text",
        name: "placeholder",
        label: "Placeholder",
      },
      {
        type: "text",
        name: "id",
        label: "ID",
      },
      {
        type: "text",
        name: "class",
        label: "Class",
      },
    ],
      
    }
    
  },
  {
    id:"label",
    label:"label",
    category:"inputs type",
    content:{tagName: 'p',
      content:'label',
    type: 'text',
    
      traits: [
      {
        type: "text",
        name: "for",
        label: "for",
      },
      {
        type: "text",
        name: "id",
        label: "ID",
      },
      
    ],
      
    }
    ,

  },
  {
  id: "email-input",
  label: "Email Input",
  category: "inputs type",

  content: {
    type: "input",
    attributes: {
      type: "email",
      placeholder: "Enter your email",
    },
    content:`<input type="email" palceholder="enter your email"/>`,
    traits: [
      {
        type: "text",
        name: "name",
        label: "Name",
      },
      {
        type: "text",
        name: "placeholder",
        label: "Placeholder",
      },
      {
        type: "text",
        name: "id",
        label: "ID",
      },
      {
        type: "text",
        name: "class",
        label: "Class",
      },
    ],
  },
  
},
{
  id:"button",
    label:`<div>custom button</div>`,
    category:"inputs type",
    content:{
    tagName: 'button',
    attributes: {
      type: 'submit',
    },
    content:'click me',
      traits: [
      {
        type: "select",
        name: "type",
        label: "Name",
        options: [
              { id: 'submit', name: 'submit' },
              { id: 'reset', name: 'cancel' },
            ] 
      },
      {
        type: "text",
        name: "id",
        label: "ID",
      },
      {
        type: "text",
        name: "class",
        label: "Class",
      },
    ],
      
    }
    
},
{
  id:"select",
  label:"select",
  category:"inputs type",
  content:{
    tagName: 'select',
    content:'<option>select option</option>',
    traits:[
       {
        type: "text",
        name: "id",
        label: "ID",
      },
      {
        type: "text",
        name: "class",
        label: "Class",
      },
      {
        type: "text",
        name: "name",
        label: "Name",
      },
    ]  
  }
}
]
export const shopBlocks = [
  {
    id: "announcement-bar",
    label: `
      <div style="text-align:center;padding:5px;">
        📢
        <div style="font-size:12px;">Announcement</div>
      </div>
    `,
    category: "Shop",
    content: `
      <div style="
        background:#111827;
        color:white;
        text-align:center;
        padding:12px;
        font-size:14px;
      ">
        🚚 Free shipping on orders over $50
      </div>
    `,
  },

  {
    id: "navbar",
    label: `
      <div style="text-align:center;padding:5px;">
        🧭
        <div style="font-size:12px;">Navbar</div>
      </div>
    `,
    category: "Shop",
    content: `
      <nav style="
        display:flex;
        justify-content:space-between;
        align-items:center;
        padding:20px 40px;
        border-bottom:1px solid #e5e7eb;
        background:white;
      ">
        <div style="font-size:24px;font-weight:700;">
          ShopLogo
        </div>

        <div style="display:flex;gap:25px;">
          <a href="#" style="text-decoration:none;color:#111827;">Home</a>
          <a href="#" style="text-decoration:none;color:#111827;">Shop</a>
          <a href="#" style="text-decoration:none;color:#111827;">Collections</a>
          <a href="#" style="text-decoration:none;color:#111827;">Contact</a>
        </div>

        <div style="display:flex;gap:20px;">
          <span>🔍</span>
          <span>❤️</span>
          <span>🛒</span>
        </div>
      </nav>
    `,
  },

  {
    id: "hero-banner",
    label: `
      <div style="text-align:center;padding:5px;">
        🎯
        <div style="font-size:12px;">Hero</div>
      </div>
    `,
    category: "Shop",
    content: `
      <section style="
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:40px;
        padding:80px 60px;
        background:#f9fafb;
      ">
        <div style="flex:1;">
          <span style="
            display:inline-block;
            background:#111827;
            color:white;
            padding:6px 12px;
            border-radius:999px;
            font-size:12px;
          ">
            NEW COLLECTION
          </span>

          <h1 style="
            font-size:48px;
            margin:20px 0;
            color:#111827;
          ">
            Discover Your Style
          </h1>

          <p style="
            color:#6b7280;
            line-height:1.8;
            margin-bottom:30px;
          ">
            Shop premium products designed to elevate your lifestyle.
          </p>

          <button style="
            padding:14px 28px;
            border:none;
            background:#111827;
            color:white;
            border-radius:8px;
            cursor:pointer;
          ">
            Shop Now
          </button>
        </div>

        <div style="flex:1;">
          <img
            src="https://placehold.co/600x500"
            style="
              width:100%;
              border-radius:16px;
            "
          />
        </div>
      </section>
    `,
  },

  {
    id: "categories",
    label: `
      <div style="text-align:center;padding:5px;">
        🗂️
        <div style="font-size:12px;">Categories</div>
      </div>
    `,
    category: "Shop",
    content: `
      <section style="padding:60px 40px;">
        <h2 style="
          text-align:center;
          margin-bottom:40px;
        ">
          Shop by Category
        </h2>

        <div style="
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
          gap:20px;
        ">

          <div style="
            border-radius:16px;
            overflow:hidden;
            border:1px solid #e5e7eb;
          ">
            <img src="https://placehold.co/400x250" style="width:100%;" />
            <div style="padding:20px;">
              <h3>Men</h3>
            </div>
          </div>

          <div style="
            border-radius:16px;
            overflow:hidden;
            border:1px solid #e5e7eb;
          ">
            <img src="https://placehold.co/400x250" style="width:100%;" />
            <div style="padding:20px;">
              <h3>Women</h3>
            </div>
          </div>

          <div style="
            border-radius:16px;
            overflow:hidden;
            border:1px solid #e5e7eb;
          ">
            <img src="https://placehold.co/400x250" style="width:100%;" />
            <div style="padding:20px;">
              <h3>Accessories</h3>
            </div>
          </div>

        </div>
      </section>
    `,
  },

  {
    id: "cta-banner",
    label: `
      <div style="text-align:center;padding:5px;">
        📣
        <div style="font-size:12px;">CTA</div>
      </div>
    `,
    category: "Shop",
    content: `
      <section style="
        margin:40px;
        padding:60px;
        background:#111827;
        color:white;
        border-radius:20px;
        text-align:center;
      ">
        <h2 style="
          font-size:36px;
          margin-bottom:20px;
        ">
          Limited Time Offer
        </h2>

        <p style="
          margin-bottom:30px;
          color:#d1d5db;
        ">
          Get 20% off selected products this week.
        </p>

        <button style="
          padding:14px 28px;
          border:none;
          border-radius:8px;
          background:white;
          color:#111827;
          cursor:pointer;
          font-weight:600;
        ">
          Shop Deals
        </button>
      </section>
    `,
  },
  {
    id: "product-card",
    label: `
      <div style="text-align:center;padding:5px;">
        ⭐
        <div style="font-size:12px;">Product Card</div>
      </div>
    `,
    category: "Shop",
    content: `
      <div
        data-product-id=""
        data-product-title="Premium Sneakers"
        data-product-price="$129"
        data-product-image="https://placehold.co/500x500"
        data-product-rating="4.8"
        style="
          max-width:320px;
          border:1px solid #e5e7eb;
          border-radius:16px;
          overflow:hidden;
          background:white;
          box-shadow:0 4px 12px rgba(0,0,0,.08);
        "
      >
        <div style="position:relative;">
          <img
            src="https://placehold.co/500x500"
            alt="Product"
            style="width:100%;display:block;"
          />

          <span style="
            position:absolute;
            top:15px;
            left:15px;
            background:#ef4444;
            color:white;
            padding:6px 12px;
            border-radius:999px;
            font-size:12px;
          ">
            SALE
          </span>
        </div>

        <div style="padding:20px;">
          <div style="font-size:13px;color:#f59e0b;">
            ★★★★☆ (4.8)
          </div>

          <h3
            style="margin:12px 0;color:#111827;"
            data-product-title-text
          >
            Premium Sneakers
          </h3>

          <p
            style="font-size:24px;font-weight:700;margin-bottom:20px;"
            data-product-price-text
          >
            $129
          </p>

          <button style="
            width:100%;
            padding:12px;
            border:none;
            border-radius:8px;
            background:#111827;
            color:white;
            cursor:pointer;
          ">
            Add to Cart
          </button>
        </div>
      </div>
    `,
  },

  // 🛍️ Product Grid
  {
    id: "product-grid",
    label: `
      <div style="text-align:center;padding:5px;">
        🛍️
        <div style="font-size:12px;">Product Grid</div>
      </div>
    `,
    category: "Shop",
    content: `
      <section style="padding:60px 40px;">
        <h2 style="
          text-align:center;
          margin-bottom:40px;
          font-size:36px;
        ">
          Products
        </h2>

        <div style="
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
          gap:25px;
        ">

          <!-- Product 1 -->
          <div data-product-id="1">
            ${`
              <div style="
                border:1px solid #e5e7eb;
                border-radius:12px;
                overflow:hidden;
                background:white;
              ">
                <img src="https://placehold.co/400x400" style="width:100%;" />
                <div style="padding:15px;">
                  <h3>Product Name</h3>
                  <p style="font-weight:bold;">$99</p>
                </div>
              </div>
            `}
          </div>

          <!-- Product 2 -->
          <div data-product-id="2">
            ${`
              <div style="
                border:1px solid #e5e7eb;
                border-radius:12px;
                overflow:hidden;
                background:white;
              ">
                <img src="https://placehold.co/400x400" style="width:100%;" />
                <div style="padding:15px;">
                  <h3>Product Name</h3>
                  <p style="font-weight:bold;">$99</p>
                </div>
              </div>
            `}
          </div>

          <!-- Product 3 -->
          <div data-product-id="3">
            ${`
              <div style="
                border:1px solid #e5e7eb;
                border-radius:12px;
                overflow:hidden;
                background:white;
              ">
                <img src="https://placehold.co/400x400" style="width:100%;" />
                <div style="padding:15px;">
                  <h3>Product Name</h3>
                  <p style="font-weight:bold;">$99</p>
                </div>
              </div>
            `}
          </div>

        </div>
      </section>
    `,
  },

  // 🔥 Featured Products
  {
    id: "featured-products",
    label: `
      <div style="text-align:center;padding:5px;">
        🔥
        <div style="font-size:12px;">Featured</div>
      </div>
    `,
    category: "Shop",
    content: `
      <section style="
        padding:80px 40px;
        background:#f9fafb;
      ">
        <h2 style="
          text-align:center;
          margin-bottom:50px;
          font-size:36px;
        ">
          Featured Products
        </h2>

        <div style="
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
          gap:30px;
        ">

          <div data-featured-product>
            <img
              src="https://placehold.co/500x350"
              style="
                width:100%;
                border-radius:16px;
              "
            />

            <h3 style="margin:15px 0;">
              Best Seller
            </h3>

            <p style="color:#6b7280;">
              Highlight your most important product here.
            </p>

            <button style="
              margin-top:20px;
              padding:12px 20px;
              border:none;
              border-radius:8px;
              background:#111827;
              color:white;
            ">
              View Product
            </button>
          </div>

        </div>
      </section>
    `,
  },

  // 🏷️ Sale Banner
  {
    id: "sale-banner",
    label: `
      <div style="text-align:center;padding:5px;">
        🏷️
        <div style="font-size:12px;">Sale</div>
      </div>
    `,
    category: "Shop",
    content: `
      <section style="
        margin:40px;
        padding:80px;
        background:linear-gradient(135deg,#111827,#374151);
        color:white;
        border-radius:24px;
        text-align:center;
      ">
        <span style="
          background:#ef4444;
          padding:8px 16px;
          border-radius:999px;
          font-size:14px;
        ">
          LIMITED OFFER
        </span>

        <h2 style="
          font-size:48px;
          margin:25px 0;
        ">
          Up to 50% OFF
        </h2>

        <p style="
          color:#d1d5db;
          margin-bottom:30px;
        ">
          Don't miss our biggest sale of the season.
        </p>

        <button style="
          padding:14px 28px;
          border:none;
          border-radius:10px;
          background:white;
          color:#111827;
          font-weight:bold;
        ">
          Shop Sale
        </button>
      </section>
    `,
  },

  // 🏢 Brand Logos
  {
    id: "brand-logos",
    label: `
      <div style="text-align:center;padding:5px;">
        🏢
        <div style="font-size:12px;">Brands</div>
      </div>
    `,
    category: "Shop",
    content: `
      <section style="
        padding:60px 40px;
      ">
        <h2 style="
          text-align:center;
          margin-bottom:40px;
        ">
          Trusted By
        </h2>

        <div style="
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
          gap:30px;
          align-items:center;
        ">

          <img src="https://placehold.co/180x80?text=Brand+1" style="width:100%;" />
          <img src="https://placehold.co/180x80?text=Brand+2" style="width:100%;" />
          <img src="https://placehold.co/180x80?text=Brand+3" style="width:100%;" />
          <img src="https://placehold.co/180x80?text=Brand+4" style="width:100%;" />
          <img src="https://placehold.co/180x80?text=Brand+5" style="width:100%;" />

        </div>
      </section>
    `,
  },
];