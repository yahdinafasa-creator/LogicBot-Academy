import React, { useEffect, useRef } from 'react';
import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';

// Custom Block Definitions
Blockly.defineBlocksWithJsonArray([
  {
    "type": "moveForward",
    "message0": "Maju ke depan",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 160,
    "tooltip": "Maju satu langkah ke depan.",
    "helpUrl": ""
  },
  {
    "type": "turnLeft",
    "message0": "Belok kiri ↺",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 160,
    "tooltip": "Berputar 90 derajat ke kiri.",
    "helpUrl": ""
  },
  {
    "type": "turnRight",
    "message0": "Belok kanan ↻",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 160,
    "tooltip": "Berputar 90 derajat ke kanan.",
    "helpUrl": ""
  },
  {
    "type": "repeat_until",
    "message0": "Ulangi sampai %1 %2 kerjakan %3",
    "args0": [
      {
        "type": "field_image",
        "src": "https://blockly-demo.appspot.com/static/demos/maze/marker.png",
        "width": 15,
        "height": 15,
        "alt": "*"
      },
      {
        "type": "input_dummy"
      },
      {
        "type": "input_statement",
        "name": "DO"
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 120,
    "tooltip": "Ulangi perintah di dalam sampai mencapai tujuan.",
    "helpUrl": ""
  },
  {
    "type": "if_path",
    "message0": "Kalau ada jalan ke %1 %2 Maka %3",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "DIRECTION",
        "options": [
          ["depan", "ahead"],
          ["kiri", "left"],
          ["kanan", "right"]
        ]
      },
      {
        "type": "input_dummy"
      },
      {
        "type": "input_statement",
        "name": "DO"
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 210,
    "tooltip": "Jika ada jalan di arah yang dipilih, maka jalankan perintah.",
    "helpUrl": ""
  },
  {
    "type": "if_else",
    "message0": "Kalau ada jalan ke %1 %2 Maka %3 Jika tidak %4",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "DIRECTION",
        "options": [
          ["depan", "ahead"],
          ["kiri", "left"],
          ["kanan", "right"]
        ]
      },
      {
        "type": "input_dummy"
      },
      {
        "type": "input_statement",
        "name": "DOTHEN"
      },
      {
        "type": "input_statement",
        "name": "DOELSE"
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 210,
    "tooltip": "Jika ada jalan di arah yang dipilih, jalankan blok pertama. Jika tidak, jalankan blok kedua.",
    "helpUrl": ""
  },
  {
    "type": "repeat_times",
    "message0": "Ulangi sebanyak %1 kali %2 kerjakan %3",
    "args0": [
      {
        "type": "field_number",
        "name": "TIMES",
        "value": 3,
        "min": 1,
        "precision": 1
      },
      {
        "type": "input_dummy"
      },
      {
        "type": "input_statement",
        "name": "DO"
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 120,
    "tooltip": "Ulangi perintah di dalam sebanyak jumlah yang ditentukan.",
    "helpUrl": ""
  }
]);

// Generators
javascriptGenerator.forBlock['moveForward'] = function(block) {
  return 'await moveForward();\n';
};
javascriptGenerator.forBlock['turnLeft'] = function(block) {
  return 'await turnLeft();\n';
};
javascriptGenerator.forBlock['turnRight'] = function(block) {
  return 'await turnRight();\n';
};
javascriptGenerator.forBlock['repeat_until'] = function(block) {
  const branch = javascriptGenerator.statementToCode(block, 'DO');
  return `while (!isFinished()) {\n  ${branch}  await new Promise(r => setTimeout(r, 10)); // Prevent infinite loops\n}\n`;
};
javascriptGenerator.forBlock['repeat_times'] = function(block) {
  const times = block.getFieldValue('TIMES');
  const branch = javascriptGenerator.statementToCode(block, 'DO');
  const loopVar = 'i_' + block.id.replace(/[^a-zA-Z0-9]/g, '');
  return `for (let ${loopVar} = 0; ${loopVar} < ${times}; ${loopVar}++) {\n  ${branch}  await new Promise(r => setTimeout(r, 10)); // Prevent infinite loops\n}\n`;
};
javascriptGenerator.forBlock['if_path'] = function(block) {
  const dir = block.getFieldValue('DIRECTION');
  const branch = javascriptGenerator.statementToCode(block, 'DO');
  return `if (isPath('${dir}')) {\n${branch}}\n`;
};
javascriptGenerator.forBlock['if_else'] = function(block) {
  const dir = block.getFieldValue('DIRECTION');
  const branchThen = javascriptGenerator.statementToCode(block, 'DOTHEN');
  const branchElse = javascriptGenerator.statementToCode(block, 'DOELSE');
  return `if (isPath('${dir}')) {\n${branchThen}} else {\n${branchElse}}\n`;
};

interface BlocklyComponentProps {
  onCodeChange: (code: string) => void;
  availableBlocks: string[];
  isDarkMode?: boolean;
}

export const BlocklyComponent: React.FC<BlocklyComponentProps> = ({ onCodeChange, availableBlocks, isDarkMode }) => {
  const blocklyDiv = useRef<HTMLDivElement>(null);
  const workspace = useRef<Blockly.WorkspaceSvg | null>(null);

  useEffect(() => {
    if (blocklyDiv.current) {
      const toolbox = {
        "kind": "flyoutToolbox",
        "contents": availableBlocks.map(type => ({
          "kind": "block",
          "type": type
        }))
      };

      workspace.current = Blockly.inject(blocklyDiv.current, {
        toolbox: toolbox,
        scrollbars: true,
        move: {
          scrollbars: true,
          drag: true,
          wheel: true
        },
        theme: isDarkMode ? Blockly.Themes.Classic : Blockly.Themes.Classic 
      });

      workspace.current.addChangeListener(() => {
        const code = javascriptGenerator.workspaceToCode(workspace.current!);
        onCodeChange(code);
      });
    }

    return () => {
      workspace.current?.dispose();
    };
  }, [availableBlocks, isDarkMode]);

  return <div ref={blocklyDiv} className="w-full h-full overflow-hidden" />;
};
